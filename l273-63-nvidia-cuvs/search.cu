// GPU-вариант урока. Вид DLPack заимствует буфер до завершения поиска.
#include <cuvs/neighbors/brute_force.h>
#include <cmath>
#include <cstdio>
#include <cstdlib>

void check(cudaError_t result) {
    if (result != cudaSuccess) {
        fprintf(stderr, "%s\n", cudaGetErrorString(result));
        exit(1);
    }
}
void check(cuvsError_t result) {
    if (result != CUVS_SUCCESS) {
        fprintf(stderr, "%s\n", cuvsGetLastErrorText());
        exit(1);
    }
}

DLManagedTensor matrix(int64_t* shape, DLDataType dtype) {
    DLManagedTensor tensor{};
    auto& view = tensor.dl_tensor;
    view.device = {kDLCUDA, 0};
    view.ndim = 2;
    view.shape = shape;
    view.dtype = dtype;
    check(cudaMalloc(&view.data, shape[0] * shape[1] * dtype.bits / 8));
    return tensor;
}

int main() {
    check(cudaSetDevice(0));
    float points[] = {0, 3, 5.1f, 10}, queries[] = {4.9f, 1};
    int64_t base_shape[] = {4, 1}, query_shape[] = {2, 1}, output_shape[] = {2, 2};
    DLDataType real{kDLFloat, 32, 1};
    auto base = matrix(base_shape, real);
    auto batch = matrix(query_shape, real);
    auto ids = matrix(output_shape, {kDLInt, 64, 1});
    auto distances = matrix(output_shape, real);
    check(cudaMemcpy(base.dl_tensor.data, points, sizeof(points), cudaMemcpyHostToDevice));
    check(cudaMemcpy(batch.dl_tensor.data, queries, sizeof(queries), cudaMemcpyHostToDevice));

    cuvsResources_t resources;
    cuvsBruteForceIndex_t index;
    check(cuvsResourcesCreate(&resources));
    check(cuvsBruteForceIndexCreate(&index));
    check(cuvsBruteForceBuild(resources, &base, L2Expanded, 0, index));
    check(cuvsBruteForceSearch(resources, index, &batch, &ids, &distances, {0, NO_FILTER}));
    check(cuvsStreamSync(resources));

    int64_t neighbors[4], expected_ids[] = {2, 1, 0, 1};
    float scores[4], expected_scores[] = {0.04f, 3.61f, 1, 4};
    check(cudaMemcpy(neighbors, ids.dl_tensor.data, sizeof(neighbors), cudaMemcpyDeviceToHost));
    check(cudaMemcpy(scores, distances.dl_tensor.data, sizeof(scores), cudaMemcpyDeviceToHost));
    bool valid = true;
    for (int slot = 0; slot < 4; ++slot) {
        printf("query %.1f → ID %lld, d² %.2f\n", queries[slot/2], (long long)neighbors[slot], scores[slot]);
        valid &= neighbors[slot] == expected_ids[slot] && std::abs(scores[slot] - expected_scores[slot]) < 1e-4f;
    }
    check(cuvsBruteForceIndexDestroy(index));
    check(cuvsResourcesDestroy(resources));
    check(cudaFree(base.dl_tensor.data));
    check(cudaFree(batch.dl_tensor.data));
    check(cudaFree(ids.dl_tensor.data));
    check(cudaFree(distances.dl_tensor.data));
    return valid ? 0 : 1;
}

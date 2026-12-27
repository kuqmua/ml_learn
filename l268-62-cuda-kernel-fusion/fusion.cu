// Одинаковые данные и одинаковая арифметика. Сверяем результаты на GPU.
#include <cuda_runtime.h>
#include <cstdio>
#include <initializer_list>
#include <cstdlib>
#define CHECK(call) do { cudaError_t status=(call); if(status!=cudaSuccess){ \
    std::fprintf(stderr,"%s: %s\n",#call,cudaGetErrorString(status)); std::exit(1); } } while(0)

__global__ void add_bias(const float* input, float* output, float bias, int count) {
    int index=blockIdx.x*blockDim.x+threadIdx.x;
    if(index<count) output[index]=input[index]+bias;
}
__global__ void relu(const float* input, float* output, int count) {
    int index=blockIdx.x*blockDim.x+threadIdx.x;
    if(index<count) output[index]=fmaxf(input[index],0.f);
}
__global__ void fused_relu(const float* input, float* output, float bias, int count) {
    int index=blockIdx.x*blockDim.x+threadIdx.x;
    if(index<count) output[index]=fmaxf(input[index]+bias,0.f);
}
int main() {
    constexpr int count=4;
    float *input, *temporary, *separate, *fused;
    for(auto ptr : {&input,&temporary,&separate,&fused})
        CHECK(cudaMallocManaged(ptr,count*sizeof(float)));
    float values[]={-3,-1,0,2};
    for(int index=0;index<count;++index) input[index]=values[index];
    add_bias<<<1,32>>>(input,temporary,1,count);
    CHECK(cudaGetLastError());
    relu<<<1,32>>>(temporary,separate,count);
    CHECK(cudaGetLastError());
    fused_relu<<<1,32>>>(input,fused,1,count);
    CHECK(cudaGetLastError());
    CHECK(cudaDeviceSynchronize());
    for(int index=0;index<count;++index) {
        std::printf("input=%g separate=%g fused=%g\n",input[index],separate[index],fused[index]);
        if(separate[index]!=fused[index] || fused[index]!=fmaxf(values[index]+1.f,0.f)) return 1;
    }
    for(auto ptr : {input,temporary,separate,fused}) CHECK(cudaFree(ptr));
}

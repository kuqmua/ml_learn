# Порядок прохождения курса

Название ведёт к интерактивной HTML-схеме. [Как открыть её из редактора](README.md). Иди сверху вниз. Номера служат постоянными ID. [Открыть схемы с поиском](docs/visuals/index.html) удобно в локальной копии репозитория.

## 01. Vectors and matrices

- 001 · [dot product](l001-01-multiply-matching-coords-then-add-results/visual.html) · [Rust](l001-01-multiply-matching-coords-then-add-results/src/main.rs)
- 002 · [L1 norm (Manhattan norm)](l002-01-calc-sum-of-absolute-vec-coords/visual.html) · [Rust](l002-01-calc-sum-of-absolute-vec-coords/src/main.rs)
- 003 · [L2 norm (Euclidean norm)](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/visual.html) · [Rust](l003-01-calc-vec-len-as-square-root-of-sum-of-squared-coords/src/main.rs)
- 004 · [squared Euclidean distance](l004-01-calc-squared-point-dist-by-summing-squared-coord-diffs/visual.html) · [Rust](l004-01-calc-squared-point-dist-by-summing-squared-coord-diffs/src/main.rs)
- 005 · [Euclidean distance](l005-01-calc-point-dist-as-square-root-of-sum-of-squared-coord-diffs/visual.html) · [Rust](l005-01-calc-point-dist-as-square-root-of-sum-of-squared-coord-diffs/src/main.rs)
- 006 · [cosine similarity](l006-01-multiply-matching-coords-then-add-results-and-normalize-by-both-vec-lens/visual.html) · [Rust](l006-01-multiply-matching-coords-then-add-results-and-normalize-by-both-vec-lens/src/main.rs)
- 007 · [vector comparison](l007-01-practice-multiplying-coords-vec-lens-and-point-dists/visual.html) · [Rust](l007-01-practice-multiplying-coords-vec-lens-and-point-dists/src/main.rs)
- 008 · [row-major order](l008-02-validate-matrix-element-count-and-row-column-indices/visual.html) · [Rust](l008-02-validate-matrix-element-count-and-row-column-indices/src/main.rs)
- 009 · [transpose](l009-02-transpose-matrix-by-turning-rows-into-columns/visual.html) · [Rust](l009-02-transpose-matrix-by-turning-rows-into-columns/src/main.rs)
- 010 · [matrix-vector product](l010-02-multiply-matrix-and-vec-by-adding-multiplied-row-coords/visual.html) · [Rust](l010-02-multiply-matrix-and-vec-by-adding-multiplied-row-coords/src/main.rs)
- 011 · [matrix product](l011-02-multiply-matrices-by-adding-multiplied-row-and-column-values/visual.html) · [Rust](l011-02-multiply-matrices-by-adding-multiplied-row-and-column-values/src/main.rs)
- 012 · [elimination method for linear systems](l012-02-solve-system-of-two-linear-equations/visual.html) · [Rust](l012-02-solve-system-of-two-linear-equations/src/main.rs)
- 013 · [matrix transposition and multiplication](l013-02-practice-matrix-shapes-row-column-swaps-and-equation-solving/visual.html) · [Rust](l013-02-practice-matrix-shapes-row-column-swaps-and-equation-solving/src/main.rs)

## 02. Derivatives and optimization

- 014 · [derivative](l014-03-calc-derivative-as-function-output-change-per-input-change/visual.html) · [Rust](l014-03-calc-derivative-as-function-output-change-per-input-change/src/main.rs)
- 015 · [partial derivative](l015-03-calc-partial-derivative-by-varying-one-of-two-inputs/visual.html) · [Rust](l015-03-calc-partial-derivative-by-varying-one-of-two-inputs/src/main.rs)
- 016 · [chain rule](l016-03-calc-composed-function-derivative-by-multiplying-rates-of-change/visual.html) · [Rust](l016-03-calc-composed-function-derivative-by-multiplying-rates-of-change/src/main.rs)
- 017 · [gradient](l017-03-calc-gradient-by-collecting-rates-of-change-for-both-inputs/visual.html) · [Rust](l017-03-calc-gradient-by-collecting-rates-of-change-for-both-inputs/src/main.rs)
- 018 · [central difference](l018-03-estimate-derivative-from-two-nearby-function-values/visual.html) · [Rust](l018-03-estimate-derivative-from-two-nearby-function-values/src/main.rs)
- 019 · [gradient check](l019-03-practice-rates-of-change-and-checks-with-nearby-values/visual.html) · [Rust](l019-03-practice-rates-of-change-and-checks-with-nearby-values/src/main.rs)
- 020 · [gradient descent](l020-04-reduce-error-by-subtracting-step-size-times-error-slope-from-parameter/visual.html) · [Rust](l020-04-reduce-error-by-subtracting-step-size-times-error-slope-from-parameter/src/main.rs)
- 021 · [iteration](l021-04-repeat-parameter-updates-and-check-error-decrease/visual.html) · [Rust](l021-04-repeat-parameter-updates-and-check-error-decrease/src/main.rs)
- 022 · [local minimum](l022-04-compare-function-valleys-reached-from-different-starts/visual.html) · [Rust](l022-04-compare-function-valleys-reached-from-different-starts/src/main.rs)
- 023 · [batch gradient](l023-04-compare-updates-from-all-examples-and-one-example/visual.html) · [Rust](l023-04-compare-updates-from-all-examples-and-one-example/src/main.rs)
- 024 · [learning rate](l024-04-practice-update-step-sizes-and-error-decrease/visual.html) · [Rust](l024-04-practice-update-step-sizes-and-error-decrease/src/main.rs)

## 03. Probability and statistics

- 025 · [conditional probability](l025-05-calc-conditional-probability-by-dividing-joint-by-known-event-probability/visual.html) · [Rust](l025-05-calc-conditional-probability-by-dividing-joint-by-known-event-probability/src/main.rs)
- 026 · [independence](l026-05-check-event-independence-by-comparing-joint-probability-with-multiplied-probabilities/visual.html) · [Rust](l026-05-check-event-independence-by-comparing-joint-probability-with-multiplied-probabilities/src/main.rs)
- 027 · [Bayes’ rule](l027-05-update-event-probability-using-observation-rates/visual.html) · [Rust](l027-05-update-event-probability-using-observation-rates/src/main.rs)
- 028 · [expected value](l028-05-calc-expected-value-by-summing-outcomes-times-probabilities/visual.html) · [Rust](l028-05-calc-expected-value-by-summing-outcomes-times-probabilities/src/main.rs)
- 029 · [simulation](l029-05-practice-event-probability-updates-and-weighted-outcome-sums/visual.html) · [Rust](l029-05-practice-event-probability-updates-and-weighted-outcome-sums/src/main.rs)
- 030 · [mean](l030-06-calc-mean-by-summing-values-and-dividing-by-count/visual.html) · [Rust](l030-06-calc-mean-by-summing-values-and-dividing-by-count/src/main.rs)
- 031 · [median](l031-06-calc-median-by-sorting-values-and-finding-middle/visual.html) · [Rust](l031-06-calc-median-by-sorting-values-and-finding-middle/src/main.rs)
- 032 · [sample variance](l032-06-calc-sample-variance-from-squared-diffs-from-mean-divided-by-count-minus-one/visual.html) · [Rust](l032-06-calc-sample-variance-from-squared-diffs-from-mean-divided-by-count-minus-one/src/main.rs)
- 033 · [quantile](l033-06-calc-quantile-by-selecting-sorted-value-at-given-sample-fraction/visual.html) · [Rust](l033-06-calc-quantile-by-selecting-sorted-value-at-given-sample-fraction/src/main.rs)
- 034 · [confidence interval](l034-06-estimate-confidence-interval-as-uncertainty-bounds-around-sample-mean/visual.html) · [Rust](l034-06-estimate-confidence-interval-as-uncertainty-bounds-around-sample-mean/src/main.rs)
- 035 · [bootstrap](l035-06-estimate-statistic-variability-by-resampling-observations-with-replacement/visual.html) · [Rust](l035-06-estimate-statistic-variability-by-resampling-observations-with-replacement/src/main.rs)
- 036 · [descriptive statistics](l036-06-practice-mean-middle-and-squared-diffs-from-mean-from-csv/visual.html) · [Rust](l036-06-practice-mean-middle-and-squared-diffs-from-mean-from-csv/src/main.rs)

## 04. Data and reproducibility

- 037 · [schema validation](l037-07-validate-csv-header-against-data-schema/visual.html) · [Rust](l037-07-validate-csv-header-against-data-schema/src/main.rs)
- 038 · [parsing](l038-07-parse-number-and-category-from-csv-row/visual.html) · [Rust](l038-07-parse-number-and-category-from-csv-row/src/main.rs)
- 039 · [data split](l039-07-split-data-for-training-model-selection-and-final-check/visual.html) · [Rust](l039-07-split-data-for-training-model-selection-and-final-check/src/main.rs)
- 040 · [imputation](l040-07-choose-missing-value-replacement-by-sorting-training-values-and-taking-upper-middle/visual.html) · [Rust](l040-07-choose-missing-value-replacement-by-sorting-training-values-and-taking-upper-middle/src/main.rs)
- 041 · [categorical encoding](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/visual.html) · [Rust](l041-07-encode-categories-by-assigning-numeric-identifiers-to-training-categories/src/main.rs)
- 042 · [data leakage](l042-07-show-how-test-data-can-contaminate-training-statistics/visual.html) · [Rust](l042-07-show-how-test-data-can-contaminate-training-statistics/src/main.rs)
- 043 · [preprocessing](l043-07-practice-data-validation-splitting-and-training-only-preparation/visual.html) · [Rust](l043-07-practice-data-validation-splitting-and-training-only-preparation/src/main.rs)
- 044 · [random seed](l044-08-repeat-random-sequence-from-same-starting-number/visual.html) · [Rust](l044-08-repeat-random-sequence-from-same-starting-number/src/main.rs)
- 045 · [majority baseline](l045-08-build-baseline-classifier-by-predicting-most-common-training-class/visual.html) · [Rust](l045-08-build-baseline-classifier-by-predicting-most-common-training-class/src/main.rs)
- 046 · [argument parsing](l046-08-read-experiment-settings-from-command-line/visual.html) · [Rust](l046-08-read-experiment-settings-from-command-line/src/main.rs)
- 047 · [training log](l047-08-record-error-after-each-training-pass/visual.html) · [Rust](l047-08-record-error-after-each-training-pass/src/main.rs)
- 048 · [data fingerprint](l048-08-calc-content-fingerprint-to-detect-dataset-changes/visual.html) · [Rust](l048-08-calc-content-fingerprint-to-detect-dataset-changes/src/main.rs)
- 049 · [reproducibility](l049-08-practice-repeatable-training-with-simple-comparison-and-data-version/visual.html) · [Rust](l049-08-practice-repeatable-training-with-simple-comparison-and-data-version/src/main.rs)

## 05. Regression and classification

- 050 · [mean squared error, MSE](l050-09-calc-mean-squared-error-by-summing-squared-errors-and-dividing-by-count/visual.html) · [Rust](l050-09-calc-mean-squared-error-by-summing-squared-errors-and-dividing-by-count/src/main.rs)
- 051 · [mean absolute error, MAE](l051-09-calc-mean-absolute-error-by-summing-absolute-errors-and-dividing-by-count/visual.html) · [Rust](l051-09-calc-mean-absolute-error-by-summing-absolute-errors-and-dividing-by-count/src/main.rs)
- 052 · [linear regression](l052-09-calc-linear-prediction-by-multiplying-input-and-adding-constant-weight/visual.html) · [Rust](l052-09-calc-linear-prediction-by-multiplying-input-and-adding-constant-weight/src/main.rs)
- 053 · [L2 penalty](l053-09-penalize-model-complexity-by-adding-large-weight-penalty/visual.html) · [Rust](l053-09-penalize-model-complexity-by-adding-large-weight-penalty/src/main.rs)
- 054 · [holdout set](l054-09-check-weighted-input-plus-constant-weight-on-unused-data/visual.html) · [Rust](l054-09-check-weighted-input-plus-constant-weight-on-unused-data/src/main.rs)
- 055 · [least squares](l055-09-practice-fitting-a-line-and-checking-prediction-errors/visual.html) · [Rust](l055-09-practice-fitting-a-line-and-checking-prediction-errors/src/main.rs)
- 056 · [sigmoid](l056-10-calc-class-probability-as-one-over-one-plus-e-to-neg-score/visual.html) · [Rust](l056-10-calc-class-probability-as-one-over-one-plus-e-to-neg-score/src/main.rs)
- 057 · [log loss](l057-10-calc-classification-loss-as-neg-log-correct-class-probability/visual.html) · [Rust](l057-10-calc-classification-loss-as-neg-log-correct-class-probability/src/main.rs)
- 058 · [logistic regression](l058-10-convert-weighted-input-plus-constant-weight-to-pos-class-probability/visual.html) · [Rust](l058-10-convert-weighted-input-plus-constant-weight-to-pos-class-probability/src/main.rs)
- 059 · [decision threshold](l059-10-choose-class-by-comparing-probability-with-threshold/visual.html) · [Rust](l059-10-choose-class-by-comparing-probability-with-threshold/src/main.rs)
- 060 · [binary classifier](l060-10-practice-learning-class-probabilities-and-choosing-threshold/visual.html) · [Rust](l060-10-practice-learning-class-probabilities-and-choosing-threshold/src/main.rs)

## 06. Prediction metrics

- 061 · [confusion matrix](l061-11-count-binary-classification-outcomes-from-targets-and-predictions/visual.html) · [Rust](l061-11-count-binary-classification-outcomes-from-targets-and-predictions/src/main.rs)
- 062 · [decision threshold](l062-11-count-binary-classification-outcomes-from-targets-and-scores-at-threshold/visual.html) · [Rust](l062-11-count-binary-classification-outcomes-from-targets-and-scores-at-threshold/src/main.rs)
- 063 · [accuracy](l063-11-calc-prediction-accuracy-as-correct-predictions-divided-by-all-predictions/visual.html) · [Rust](l063-11-calc-prediction-accuracy-as-correct-predictions-divided-by-all-predictions/src/main.rs)
- 064 · [precision](l064-11-calc-pos-prediction-precision-as-true-poss-divided-by-pos-predictions/visual.html) · [Rust](l064-11-calc-pos-prediction-precision-as-true-poss-divided-by-pos-predictions/src/main.rs)
- 065 · [recall](l065-11-calc-pos-detection-recall-as-true-poss-divided-by-actual-poss/visual.html) · [Rust](l065-11-calc-pos-detection-recall-as-true-poss-divided-by-actual-poss/src/main.rs)
- 066 · [harmonic mean](l066-11-calc-f1-score-as-twice-precision-times-recall-divided-by-their-sum/visual.html) · [Rust](l066-11-calc-f1-score-as-twice-precision-times-recall-divided-by-their-sum/src/main.rs)
- 067 · [F1 score](l067-11-calc-f1-score-from-counts-by-multiplying-precision-and-recall-by-two-then-dividing-by-sum/visual.html) · [Rust](l067-11-calc-f1-score-from-counts-by-multiplying-precision-and-recall-by-two-then-dividing-by-sum/src/main.rs)
- 068 · [area under the ROC curve, ROC AUC](l068-11-calc-ranking-quality-as-share-of-correctly-ordered-pos-neg-pairs/visual.html) · [Rust](l068-11-calc-ranking-quality-as-share-of-correctly-ordered-pos-neg-pairs/src/main.rs)
- 069 · [average precision, AP](l069-11-calc-average-precision-by-summing-precision-times-recall-increases/visual.html) · [Rust](l069-11-calc-average-precision-by-summing-precision-times-recall-increases/src/main.rs)
- 070 · [class imbalance](l070-11-practice-checking-predictions-when-one-class-is-rare/visual.html) · [Rust](l070-11-practice-checking-predictions-when-one-class-is-rare/src/main.rs)

## 07. Nearest neighbors and naive Bayes

- 071 · [nearest neighbor](l071-12-calc-squared-example-dist-by-summing-squared-feature-diffs/visual.html) · [Rust](l071-12-calc-squared-example-dist-by-summing-squared-feature-diffs/src/main.rs)
- 072 · [feature scaling](l072-12-put-features-on-comparable-scales-before-measuring-dist/visual.html) · [Rust](l072-12-put-features-on-comparable-scales-before-measuring-dist/src/main.rs)
- 073 · [k-nearest neighbors, kNN](l073-12-choose-how-many-nearby-examples-vote-for-class/visual.html) · [Rust](l073-12-choose-how-many-nearby-examples-vote-for-class/src/main.rs)
- 074 · [brute-force search](l074-12-count-coord-comparisons-when-searching-all-training-points/visual.html) · [Rust](l074-12-count-coord-comparisons-when-searching-all-training-points/src/main.rs)
- 075 · [scaled kNN](l075-12-practice-class-voting-by-nearby-examples-after-feature-scaling/visual.html) · [Rust](l075-12-practice-class-voting-by-nearby-examples-after-feature-scaling/src/main.rs)
- 076 · [naive Bayes classifier](l076-13-calc-joint-class-and-feature-score-by-multiplying-probabilities/visual.html) · [Rust](l076-13-calc-joint-class-and-feature-score-by-multiplying-probabilities/src/main.rs)
- 077 · [class prior](l077-13-estimate-class-probabilities-as-class-counts-divided-by-training-size/visual.html) · [Rust](l077-13-estimate-class-probabilities-as-class-counts-divided-by-training-size/src/main.rs)
- 078 · [Laplace smoothing](l078-13-avoid-zero-word-probabilities-by-adding-one-to-counts/visual.html) · [Rust](l078-13-avoid-zero-word-probabilities-by-adding-one-to-counts/src/main.rs)
- 079 · [log-likelihood](l079-13-practice-choosing-text-class-by-word-probabilities/visual.html) · [Rust](l079-13-practice-choosing-text-class-by-word-probabilities/src/main.rs)

## 08. Trees and ensembles

- 080 · [entropy](l080-14-calc-class-entropy-as-neg-sum-of-shares-times-logarithms/visual.html) · [Rust](l080-14-calc-class-entropy-as-neg-sum-of-shares-times-logarithms/src/main.rs)
- 081 · [Gini impurity](l081-14-calc-class-mixing-as-one-minus-sum-of-squared-class-shares/visual.html) · [Rust](l081-14-calc-class-mixing-as-one-minus-sum-of-squared-class-shares/src/main.rs)
- 082 · [split criterion](l082-14-choose-threshold-that-best-separates-classes/visual.html) · [Rust](l082-14-choose-threshold-that-best-separates-classes/src/main.rs)
- 083 · [overfitting](l083-14-compare-training-and-new-data-errors-as-tree-grows/visual.html) · [Rust](l083-14-compare-training-and-new-data-errors-as-tree-grows/src/main.rs)
- 084 · [decision tree](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/visual.html) · [Rust](l084-14-practice-threshold-tree-with-class-separation-and-depth-limit/src/main.rs)
- 085 · [bootstrap sample](l085-15-create-bootstrap-training-samples-by-drawing-examples-with-replacement/visual.html) · [Rust](l085-15-create-bootstrap-training-samples-by-drawing-examples-with-replacement/src/main.rs)
- 086 · [bootstrap aggregating, bagging](l086-15-train-several-models-on-different-resampled-data/visual.html) · [Rust](l086-15-train-several-models-on-different-resampled-data/src/main.rs)
- 087 · [majority vote](l087-15-choose-class-by-majority-of-model-votes/visual.html) · [Rust](l087-15-choose-class-by-majority-of-model-votes/src/main.rs)
- 088 · [bias and variance](l088-15-measure-average-prediction-offset-and-prediction-spread/visual.html) · [Rust](l088-15-measure-average-prediction-offset-and-prediction-spread/src/main.rs)
- 089 · [tree ensemble](l089-15-practice-models-trained-on-resampled-data-and-majority-voting/visual.html) · [Rust](l089-15-practice-models-trained-on-resampled-data-and-majority-voting/src/main.rs)
- 090 · [boosting](l090-16-fit-next-tree-to-errors-of-current-predictions/visual.html) · [Rust](l090-16-fit-next-tree-to-errors-of-current-predictions/src/main.rs)
- 091 · [oblivious tree](l091-16-predict-tree-output-by-choosing-leaf-with-shared-threshold-tests/visual.html) · [Rust](l091-16-predict-tree-output-by-choosing-leaf-with-shared-threshold-tests/src/main.rs)
- 092 · [ordered target encoding](l092-16-encode-categories-as-average-previous-targets-with-prior-weight/visual.html) · [Rust](l092-16-encode-categories-as-average-previous-targets-with-prior-weight/src/main.rs)
- 093 · [ordered boosting](l093-16-correct-errors-using-models-trained-only-on-earlier-rows/visual.html) · [Rust](l093-16-correct-errors-using-models-trained-only-on-earlier-rows/src/main.rs)
- 094 · [categorical boosting](l094-16-combine-earlier-category-averages-with-shared-level-threshold-trees/visual.html) · [Rust](l094-16-combine-earlier-category-averages-with-shared-level-threshold-trees/src/main.rs)

## 09. Validation, clustering and PCA

- 095 · [cross-validation](l095-17-take-turns-holding-out-each-data-group-for-validation/visual.html) · [Rust](l095-17-take-turns-holding-out-each-data-group-for-validation/src/main.rs)
- 096 · [stratification](l096-17-keep-class-shares-similar-across-data-groups/visual.html) · [Rust](l096-17-keep-class-shares-similar-across-data-groups/src/main.rs)
- 097 · [nested cross-validation](l097-17-choose-settings-on-inner-data-groups-and-check-on-outer-groups/visual.html) · [Rust](l097-17-choose-settings-on-inner-data-groups-and-check-on-outer-groups/src/main.rs)
- 098 · [within-fold preprocessing](l098-17-fit-feature-preparation-only-on-current-training-group/visual.html) · [Rust](l098-17-fit-feature-preparation-only-on-current-training-group/src/main.rs)
- 099 · [model selection](l099-17-practice-nested-data-splits-with-class-balance-and-no-answer-leakage/visual.html) · [Rust](l099-17-practice-nested-data-splits-with-class-balance-and-no-answer-leakage/src/main.rs)
- 100 · [centroid](l100-18-calc-group-center-by-averaging-point-coords/visual.html) · [Rust](l100-18-calc-group-center-by-averaging-point-coords/src/main.rs)
- 101 · [initialization](l101-18-choose-starting-centers-for-grouping-nearby-points/visual.html) · [Rust](l101-18-choose-starting-centers-for-grouping-nearby-points/src/main.rs)
- 102 · [inertia](l102-18-calc-within-group-spread-as-sum-of-squared-dists-to-centers/visual.html) · [Rust](l102-18-calc-within-group-spread-as-sum-of-squared-dists-to-centers/src/main.rs)
- 103 · [cluster count](l103-18-choose-group-count-by-comparing-squared-dist-sums/visual.html) · [Rust](l103-18-choose-group-count-by-comparing-squared-dist-sums/src/main.rs)
- 104 · [k-means](l104-18-practice-assigning-points-to-nearest-centers-and-updating-centers/visual.html) · [Rust](l104-18-practice-assigning-points-to-nearest-centers-and-updating-centers/src/main.rs)
- 105 · [centering](l105-19-center-feature-values-by-subtracting-training-mean/visual.html) · [Rust](l105-19-center-feature-values-by-subtracting-training-mean/src/main.rs)
- 106 · [covariance](l106-19-calc-covariance-by-multiplying-paired-diffs-from-mean-then-dividing-sum/visual.html) · [Rust](l106-19-calc-covariance-by-multiplying-paired-diffs-from-mean-then-dividing-sum/src/main.rs)
- 107 · [principal direction](l107-19-find-principal-direction-by-maximizing-projected-point-spread/visual.html) · [Rust](l107-19-find-principal-direction-by-maximizing-projected-point-spread/src/main.rs)
- 108 · [explained variance ratio](l108-19-calc-explained-spread-share-by-dividing-direction-spread-by-total/visual.html) · [Rust](l108-19-calc-explained-spread-share-by-dividing-direction-spread-by-total/src/main.rs)
- 109 · [principal component analysis, PCA](l109-19-practice-centering-points-and-projecting-onto-largest-spread-direction/visual.html) · [Rust](l109-19-practice-centering-points-and-projecting-onto-largest-spread-direction/src/main.rs)

## 10. Computation graphs and neural networks

- 110 · [forward pass](l110-20-calc-forward-result-by-evaluating-intermediate-operations-in-order/visual.html) · [Rust](l110-20-calc-forward-result-by-evaluating-intermediate-operations-in-order/src/main.rs)
- 111 · [backpropagation](l111-20-calc-input-influence-by-passing-output-slopes-back-through-operations/visual.html) · [Rust](l111-20-calc-input-influence-by-passing-output-slopes-back-through-operations/src/main.rs)
- 112 · [gradient accumulation](l112-20-calc-total-input-influence-by-adding-all-path-contributions/visual.html) · [Rust](l112-20-calc-total-input-influence-by-adding-all-path-contributions/src/main.rs)
- 113 · [tanh derivative](l113-20-practice-forward-values-and-backward-rates-of-change/visual.html) · [Rust](l113-20-practice-forward-values-and-backward-rates-of-change/src/main.rs)
- 114 · [fully connected layer, dense layer](l114-21-calc-layer-output-by-summing-weighted-inputs-and-adding-constant-weights/visual.html) · [Rust](l114-21-calc-layer-output-by-summing-weighted-inputs-and-adding-constant-weights/src/main.rs)
- 115 · [weight and bias](l115-21-identify-adjustable-input-and-constant-weights-in-network/visual.html) · [Rust](l115-21-identify-adjustable-input-and-constant-weights-in-network/src/main.rs)
- 116 · [rectified linear unit, ReLU](l116-21-calc-rectified-activation-by-replacing-neg-outputs-with-zero/visual.html) · [Rust](l116-21-calc-rectified-activation-by-replacing-neg-outputs-with-zero/src/main.rs)
- 117 · [symmetry breaking](l117-21-break-neuron-symmetry-by-choosing-different-starting-weights/visual.html) · [Rust](l117-21-break-neuron-symmetry-by-choosing-different-starting-weights/src/main.rs)
- 118 · [mini-batch](l118-21-update-network-using-average-error-slopes-from-small-example-group/visual.html) · [Rust](l118-21-update-network-using-average-error-slopes-from-small-example-group/src/main.rs)
- 119 · [exclusive OR, XOR](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/visual.html) · [Rust](l119-21-practice-training-several-weighted-layers-with-nonlinear-outputs/src/main.rs)
- 120 · [reverse-mode differentiation](l120-22-calc-output-change-for-each-input-by-reversing-operations/visual.html) · [Rust](l120-22-calc-output-change-for-each-input-by-reversing-operations/src/main.rs)
- 121 · [shape check](l121-22-check-matrix-dimensions-before-and-after-multiplication/visual.html) · [Rust](l121-22-check-matrix-dimensions-before-and-after-multiplication/src/main.rs)
- 122 · [broadcasting](l122-22-shift-matrix-rows-by-adding-same-constant-weight-vec-to-each-row/visual.html) · [Rust](l122-22-shift-matrix-rows-by-adding-same-constant-weight-vec-to-each-row/src/main.rs)
- 123 · [gradient check](l123-22-compare-formula-rates-of-change-with-nearby-value-estimates/visual.html) · [Rust](l123-22-compare-formula-rates-of-change-with-nearby-value-estimates/src/main.rs)
- 124 · [matrix gradient](l124-22-practice-reversing-operations-and-checking-input-rates-of-change/visual.html) · [Rust](l124-22-practice-reversing-operations-and-checking-input-rates-of-change/src/main.rs)
- 328 · [activation checkpointing / recomputation](l328-69-activation-checkpointing/visual.html) · [Rust](l328-69-activation-checkpointing/src/main.rs)

## 11. Training and numerical precision

- 125 · [stochastic gradient descent, SGD](l125-23-update-linear-weight-after-each-training-example/visual.html) · [Rust](l125-23-update-linear-weight-after-each-training-example/src/main.rs)
- 126 · [momentum](l126-23-calc-momentum-update-by-combining-current-slope-and-past-direction/visual.html) · [Rust](l126-23-calc-momentum-update-by-combining-current-slope-and-past-direction/src/main.rs)
- 127 · [adaptive moment estimation, Adam](l127-23-calc-adaptive-update-from-running-means-of-slopes-and-squared-slopes/visual.html) · [Rust](l127-23-calc-adaptive-update-from-running-means-of-slopes-and-squared-slopes/src/main.rs)
- 330 · [learning rate warmup](l330-69-warmup/visual.html) · [Rust](l330-69-warmup/src/main.rs)
- 293 · [cosine decay](l293-69-cosine-decay/visual.html) · [Rust](l293-69-cosine-decay/src/main.rs)
- 128 · [input centering](l128-23-center-training-feature-by-subtracting-its-mean-before-model-update/visual.html) · [Rust](l128-23-center-training-feature-by-subtracting-its-mean-before-model-update/src/main.rs)
- 129 · [gradient clipping](l129-23-prevent-large-updates-by-clamping-error-slopes-to-symmetric-interval/visual.html) · [Rust](l129-23-prevent-large-updates-by-clamping-error-slopes-to-symmetric-interval/src/main.rs)
- 265 · [global gradient norm clipping](l265-61-global-gradient-clipping/visual.html) · [Rust](l265-61-global-gradient-clipping/src/main.rs)
- 327 · [gradient accumulation](l327-69-gradient-accumulation/visual.html) · [Rust](l327-69-gradient-accumulation/src/main.rs)
- 266 · [decoupled weight decay, AdamW](l266-61-adamw-weight-decay/visual.html) · [Rust](l266-61-adamw-weight-decay/src/main.rs)
- 130 · [early stopping](l130-23-stop-when-error-on-validation-data-no-longer-improves/visual.html) · [Rust](l130-23-stop-when-error-on-validation-data-no-longer-improves/src/main.rs)
- 131 · [stable update](l131-23-practice-stable-weight-updates-and-stopping-on-validation-error/visual.html) · [Rust](l131-23-practice-stable-weight-updates-and-stopping-on-validation-error/src/main.rs)
- 250 · [single-precision floating point, float32](l250-55-calc-float32-arithmetic-using-integer-bits/visual.html) · [Rust](l250-55-calc-float32-arithmetic-using-integer-bits/src/main.rs)
- 313 · [bfloat16](l313-69-bf16/visual.html) · [Rust](l313-69-bf16/src/main.rs)
- 329 · [mixed precision](l329-69-mixed-precision/visual.html) · [Rust](l329-69-mixed-precision/src/main.rs)

## 12. Convolutions and digit recognition

- 132 · [convolution](l132-24-calc-image-filter-response-by-summing-weighted-local-pixels/visual.html) · [Rust](l132-24-calc-image-filter-response-by-summing-weighted-local-pixels/src/main.rs)
- 133 · [stride](l133-24-move-pixel-filter-by-fixed-step-across-image/visual.html) · [Rust](l133-24-move-pixel-filter-by-fixed-step-across-image/src/main.rs)
- 134 · [zero padding](l134-24-preserve-image-border-context-by-surrounding-image-with-zeros/visual.html) · [Rust](l134-24-preserve-image-border-context-by-surrounding-image-with-zeros/src/main.rs)
- 135 · [max pooling](l135-24-reduce-image-size-by-taking-local-window-maxima/visual.html) · [Rust](l135-24-reduce-image-size-by-taking-local-window-maxima/src/main.rs)
- 136 · [weight sharing](l136-24-reuse-same-pixel-filter-to-find-local-image-patterns/visual.html) · [Rust](l136-24-reuse-same-pixel-filter-to-find-local-image-patterns/src/main.rs)
- 137 · [convolution and pooling](l137-24-practice-sliding-image-filter-zero-borders-and-local-maxima/visual.html) · [Rust](l137-24-practice-sliding-image-filter-zero-borders-and-local-maxima/src/main.rs)
- 243 · [nearest centroid](l243-48-classify-mnist-digits-by-nearest-class-mean/visual.html) · [Rust](l243-48-classify-mnist-digits-by-nearest-class-mean/src/main.rs)
- 244 · [linear classifier](l244-49-classify-mnist-with-linear-softmax/visual.html) · [Rust](l244-49-classify-mnist-with-linear-softmax/src/main.rs)
- 245 · [hidden layer](l245-50-classify-mnist-with-hidden-layer/visual.html) · [Rust](l245-50-classify-mnist-with-hidden-layer/src/main.rs)
- 246 · [convolutional neural network, CNN](l246-51-classify-mnist-with-convolutional-network/visual.html) · [Rust](l246-51-classify-mnist-with-convolutional-network/src/main.rs)

## 13. Sequence memory and signals

- 138 · [recurrent neural network, RNN](l138-25-calc-memory-states-by-applying-tanh-to-weighted-input-plus-weighted-previous-state/visual.html) · [Rust](l138-25-calc-memory-states-by-applying-tanh-to-weighted-input-plus-weighted-previous-state/src/main.rs)
- 139 · [backpropagation through time, BPTT](l139-25-calc-memory-parameter-influence-by-passing-error-changes-back-in-time/visual.html) · [Rust](l139-25-calc-memory-parameter-influence-by-passing-error-changes-back-in-time/src/main.rs)
- 140 · [long short-term memory, LSTM](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/visual.html) · [Rust](l140-25-calc-lstm-memory-and-output-by-mixing-old-memory-with-candidate-then-gating-output/src/main.rs)
- 141 · [gated recurrent unit, GRU](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/visual.html) · [Rust](l141-25-calc-gru-state-by-mixing-previous-state-with-candidate-using-update-fraction/src/main.rs)
- 142 · [causal convolution](l142-26-calc-causal-filter-output-by-summing-weighted-current-and-spaced-past-values/visual.html) · [Rust](l142-26-calc-causal-filter-output-by-summing-weighted-current-and-spaced-past-values/src/main.rs)
- 143 · [dilated convolution](l143-26-expand-filter-history-by-increasing-gaps-between-used-past-values/visual.html) · [Rust](l143-26-expand-filter-history-by-increasing-gaps-between-used-past-values/src/main.rs)
- 144 · [gated activation](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/visual.html) · [Rust](l144-26-calc-gated-signal-as-tanh-times-sigmoid-share/src/main.rs)
- 145 · [residual and skip connections](l145-26-calc-input-plus-transform-and-separate-transform-output/visual.html) · [Rust](l145-26-calc-input-plus-transform-and-separate-transform-output/src/main.rs)
- 146 · [autoregressive audio generation](l146-26-calc-probability-of-next-sound-sample-from-history/visual.html) · [Rust](l146-26-calc-probability-of-next-sound-sample-from-history/src/main.rs)
- 212 · [state decay](l212-40-calc-memory-states-by-repeatedly-adding-weighted-input-to-retained-previous-state/visual.html) · [Rust](l212-40-calc-memory-states-by-repeatedly-adding-weighted-input-to-retained-previous-state/src/main.rs)
- 213 · [state reset](l213-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/visual.html) · [Rust](l213-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/src/main.rs)
- 214 · [selective memory](l214-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/visual.html) · [Rust](l214-40-calc-memory-states-by-adding-input-to-retained-state-or-resetting-to-input/src/main.rs)
- 340 · [selective state space model, SSM](l340-70-selective-state-space-model/visual.html) · [Rust](l340-70-selective-state-space-model/src/main.rs)

## 14. Tokens, vocabularies and embeddings

- 147 · [UTF-8](l147-27-encode-unicode-characters-as-utf8-bytes/visual.html) · [Rust](l147-27-encode-unicode-characters-as-utf8-bytes/src/main.rs)
- 148 · [byte pair encoding, BPE](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/visual.html) · [Rust](l148-27-train-text-tokenizer-by-repeatedly-merging-most-frequent-adjacent-pair/src/main.rs)
- 149 · [BPE round trip](l149-27-encode-and-decode-text-using-learned-pair-merges/visual.html) · [Rust](l149-27-encode-and-decode-text-using-learned-pair-merges/src/main.rs)
- 150 · [chat template](l150-27-serialize-chat-message-by-adding-start-role-and-end-markers/visual.html) · [Rust](l150-27-serialize-chat-message-by-adding-start-role-and-end-markers/src/main.rs)
- 151 · [sequence compression](l151-27-compare-byte-splitting-and-learned-text-pieces-on-new-strings/visual.html) · [Rust](l151-27-compare-byte-splitting-and-learned-text-pieces-on-new-strings/src/main.rs)
- 152 · [vocabulary](l152-28-encode-text-pieces-by-assigning-vocabulary-identifiers/visual.html) · [Rust](l152-28-encode-text-pieces-by-assigning-vocabulary-identifiers/src/main.rs)
- 153 · [special tokens](l153-28-reserve-identifiers-for-unknown-words-and-sequence-boundaries/visual.html) · [Rust](l153-28-reserve-identifiers-for-unknown-words-and-sequence-boundaries/src/main.rs)
- 154 · [embedding lookup](l154-28-create-word-vec-representations-as-numeric-coord-lists/visual.html) · [Rust](l154-28-create-word-vec-representations-as-numeric-coord-lists/src/main.rs)
- 155 · [embedding similarity](l155-28-calc-word-vec-similarity-by-multiplying-matching-coords-then-adding/visual.html) · [Rust](l155-28-calc-word-vec-similarity-by-multiplying-matching-coords-then-adding/src/main.rs)
- 156 · [embedding training](l156-28-practice-text-piece-identifiers-and-word-coord-vecs/visual.html) · [Rust](l156-28-practice-text-piece-identifiers-and-word-coord-vecs/src/main.rs)
- 251 · [merge rank](l251-56-tokenize-by-byte-pair-merges/visual.html) · [Rust](l251-56-tokenize-by-byte-pair-merges/src/main.rs)
- 252 · [unigram segmentation](l252-57-tokenize-with-sentencepiece-unigram/visual.html) · [Rust](l252-57-tokenize-with-sentencepiece-unigram/src/main.rs)
- 289 · [data mixture](l289-72-data-mixture/visual.html) · [Rust](l289-72-data-mixture/src/main.rs)

## 15. Language modeling and training on names

- 157 · [bigram](l157-29-predict-next-text-piece-from-adjacent-pair-counts/visual.html) · [Rust](l157-29-predict-next-text-piece-from-adjacent-pair-counts/src/main.rs)
- 158 · [negative log-likelihood, NLL](l158-29-calc-next-token-loss-as-average-neg-log-correct-token-probability/visual.html) · [Rust](l158-29-calc-next-token-loss-as-average-neg-log-correct-token-probability/src/main.rs)
- 159 · [perplexity](l159-29-calc-perplexity-as-e-to-average-neg-log-probability/visual.html) · [Rust](l159-29-calc-perplexity-as-e-to-average-neg-log-probability/src/main.rs)
- 160 · [categorical sampling](l160-29-randomly-choose-next-text-piece-according-to-probabilities/visual.html) · [Rust](l160-29-randomly-choose-next-text-piece-according-to-probabilities/src/main.rs)
- 161 · [add-one smoothing](l161-29-practice-pair-count-language-model-error-and-text-generation/visual.html) · [Rust](l161-29-practice-pair-count-language-model-error-and-text-generation/src/main.rs)
- 247 · [character-level multilayer perceptron](l247-52-generate-names-with-makemore-mlp/visual.html) · [Rust](l247-52-generate-names-with-makemore-mlp/src/main.rs)
- 249 · [batch normalization, BatchNorm](l249-54-makemore-batch-normalization/visual.html) · [Rust](l249-54-makemore-batch-normalization/src/main.rs)
- 267 · [non-uniform memory access, NUMA](l267-62-numa-memory-locality/visual.html) · [Rust](l267-62-numa-memory-locality/src/main.rs)
- 268 · [CUDA kernel fusion](l268-62-cuda-kernel-fusion/visual.html) · [Rust](l268-62-cuda-kernel-fusion/src/main.rs)
- 248 · [GPU batch padding](l248-53-train-makemore-mlp-with-cutile/visual.html) · [Rust](l248-53-train-makemore-mlp-with-cutile/src/main.rs)

## 16. Distributed computing

- 315 · [data parallelism, DP](l315-77-data-parallelism/visual.html) · [Rust](l315-77-data-parallelism/src/main.rs)
- 316 · [tensor parallelism, TP](l316-77-tensor-parallelism/visual.html) · [Rust](l316-77-tensor-parallelism/src/main.rs)
- 317 · [pipeline parallelism, PP](l317-77-pipeline-parallelism/visual.html) · [Rust](l317-77-pipeline-parallelism/src/main.rs)
- 345 · [computation–communication overlap, DualPipe](l345-77-dualpipe/visual.html) · [Rust](l345-77-dualpipe/src/main.rs)

## 17. Retrieval and document question answering

- 162 · [inverted index](l162-30-find-documents-containing-query-words/visual.html) · [Rust](l162-30-find-documents-containing-query-words/src/main.rs)
- 163 · [term frequency–inverse document frequency, TF-IDF](l163-30-calc-word-importance-by-weighting-frequency-with-document-rarity/visual.html) · [Rust](l163-30-calc-word-importance-by-weighting-frequency-with-document-rarity/src/main.rs)
- 164 · [cosine similarity](l164-30-calc-query-document-cos-of-angle-between-vecs/visual.html) · [Rust](l164-30-calc-query-document-cos-of-angle-between-vecs/src/main.rs)
- 165 · [ranking](l165-30-select-documents-with-highest-scores/visual.html) · [Rust](l165-30-select-documents-with-highest-scores/src/main.rs)
- 166 · [vector search](l166-30-practice-document-search-by-word-matches-rarity-and-vec-direction/visual.html) · [Rust](l166-30-practice-document-search-by-word-matches-rarity-and-vec-direction/src/main.rs)
- 269 · [postings list intersection](l269-63-inverted-index/visual.html) · [Rust](l269-63-inverted-index/src/main.rs)
- 270 · [log-structured merge tree, LSM-tree](l270-63-lsm-tree/visual.html) · [Rust](l270-63-lsm-tree/src/main.rs)
- 271 · [IVF-Flat](l271-63-ivf-flat/visual.html) · [Rust](l271-63-ivf-flat/src/main.rs)
- 272 · [hierarchical navigable small world, HNSW](l272-63-hnsw-search/visual.html) · [Rust](l272-63-hnsw-search/src/main.rs)
- 273 · [batched nearest neighbor search with NVIDIA cuVS](l273-63-nvidia-cuvs/visual.html) · [Rust](l273-63-nvidia-cuvs/src/main.rs)
- 204 · [retrieval-augmented generation, RAG](l204-38-provide-found-document-fragment-as-answer-context/visual.html) · [Rust](l204-38-provide-found-document-fragment-as-answer-context/src/main.rs)
- 205 · [context budget](l205-38-limit-found-fragment-count-to-fit-answer-context/visual.html) · [Rust](l205-38-limit-found-fragment-count-to-fit-answer-context/src/main.rs)
- 206 · [attribution](l206-38-include-source-document-identifier-in-answer/visual.html) · [Rust](l206-38-include-source-document-identifier-in-answer/src/main.rs)
- 207 · [abstention threshold](l207-38-decline-answer-when-source-match-score-is-too-low/visual.html) · [Rust](l207-38-decline-answer-when-source-match-score-is-too-low/src/main.rs)
- 208 · [grounded answer](l208-38-practice-answers-from-found-documents-with-source-checks/visual.html) · [Rust](l208-38-practice-answers-from-found-documents-with-source-checks/src/main.rs)
- 299 · [long context](l299-75-long-context/visual.html) · [Rust](l299-75-long-context/src/main.rs)

## 18. Diffusion and reinforcement learning

- 209 · [forward diffusion](l209-39-calc-noisy-signal-by-mixing-signal-and-noise-using-square-roots-of-variance-shares/visual.html) · [Rust](l209-39-calc-noisy-signal-by-mixing-signal-and-noise-using-square-roots-of-variance-shares/src/main.rs)
- 210 · [noise prediction](l210-39-train-weighted-input-model-to-predict-added-noise/visual.html) · [Rust](l210-39-train-weighted-input-model-to-predict-added-noise/src/main.rs)
- 211 · [denoising](l211-39-recover-clean-signal-by-subtracting-scaled-noise-then-dividing-by-signal-scale/visual.html) · [Rust](l211-39-recover-clean-signal-by-subtracting-scaled-noise-then-dividing-by-signal-scale/src/main.rs)
- 215 · [state](l215-41-describe-agent-position-and-available-world-states/visual.html) · [Rust](l215-41-describe-agent-position-and-available-world-states/src/main.rs)
- 216 · [transition](l216-41-move-agent-left-or-right-within-world-boundaries/visual.html) · [Rust](l216-41-move-agent-left-or-right-within-world-boundaries/src/main.rs)
- 217 · [return](l217-41-assign-reward-to-agent-state-transition/visual.html) · [Rust](l217-41-assign-reward-to-agent-state-transition/src/main.rs)
- 218 · [greedy action](l218-41-choose-action-with-highest-estimated-reward/visual.html) · [Rust](l218-41-choose-action-with-highest-estimated-reward/src/main.rs)
- 219 · [epsilon-greedy policy](l219-41-balance-exploration-and-known-rewards-by-sometimes-choosing-random-action/visual.html) · [Rust](l219-41-balance-exploration-and-known-rewards-by-sometimes-choosing-random-action/src/main.rs)
- 220 · [Q-learning](l220-41-practice-learning-action-values-from-movement-and-rewards/visual.html) · [Rust](l220-41-practice-learning-action-values-from-movement-and-rewards/src/main.rs)
- 274 · [actor-critic](l274-64-actor-critic/visual.html) · [Rust](l274-64-actor-critic/src/main.rs)
- 254 · [proximal policy optimization, PPO-Clip](l254-59-train-agent-with-ppo-clip/visual.html) · [Rust](l254-59-train-agent-with-ppo-clip/src/main.rs)
- 306 · [on-policy / off-policy learning](l306-79-on-policy/visual.html) · [Rust](l306-79-on-policy/src/main.rs)

## 19. Model evaluation, saving and inference

- 221 · [mean shift](l221-42-compare-feature-means-to-detect-changed-data/visual.html) · [Rust](l221-42-compare-feature-means-to-detect-changed-data/src/main.rs)
- 222 · [calibration](l222-42-check-probability-calibration-by-comparing-predictions-with-event-frequencies/visual.html) · [Rust](l222-42-check-probability-calibration-by-comparing-predictions-with-event-frequencies/src/main.rs)
- 223 · [subgroup evaluation](l223-42-compare-prediction-errors-across-data-subgroups/visual.html) · [Rust](l223-42-compare-prediction-errors-across-data-subgroups/src/main.rs)
- 224 · [sample size](l224-42-explain-what-small-test-samples-cannot-establish/visual.html) · [Rust](l224-42-explain-what-small-test-samples-cannot-establish/src/main.rs)
- 225 · [model evaluation](l225-42-practice-checking-data-changes-probabilities-and-subgroup-errors/visual.html) · [Rust](l225-42-practice-checking-data-changes-probabilities-and-subgroup-errors/src/main.rs)
- 226 · [serialization](l226-43-save-model-weights-in-defined-file-fields/visual.html) · [Rust](l226-43-save-model-weights-in-defined-file-fields/src/main.rs)
- 227 · [version check](l227-43-read-model-file-version-before-loading-weights/visual.html) · [Rust](l227-43-read-model-file-version-before-loading-weights/src/main.rs)
- 228 · [data validation](l228-43-validate-model-field-count-and-reject-nonfinite-weights/visual.html) · [Rust](l228-43-validate-model-field-count-and-reject-nonfinite-weights/src/main.rs)
- 229 · [format migration](l229-43-load-both-supported-old-and-new-model-file-versions/visual.html) · [Rust](l229-43-load-both-supported-old-and-new-model-file-versions/src/main.rs)
- 230 · [round trip](l230-43-practice-saving-loading-and-validating-versioned-model-files/visual.html) · [Rust](l230-43-practice-saving-loading-and-validating-versioned-model-files/src/main.rs)
- 231 · [CSV data contract](l231-44-define-csv-input-and-prediction-output-columns/visual.html) · [Rust](l231-44-define-csv-input-and-prediction-output-columns/src/main.rs)
- 232 · [batch inference](l232-44-predict-values-for-several-csv-rows-in-one-run/visual.html) · [Rust](l232-44-predict-values-for-several-csv-rows-in-one-run/src/main.rs)
- 233 · [parse error](l233-44-report-invalid-input-with-its-row-number/visual.html) · [Rust](l233-44-report-invalid-input-with-its-row-number/src/main.rs)
- 234 · [latency](l234-44-measure-prediction-time-for-increasing-row-counts/visual.html) · [Rust](l234-44-measure-prediction-time-for-increasing-row-counts/src/main.rs)
- 235 · [prediction pipeline](l235-44-practice-reading-csv-and-producing-predictions-from-command-line/visual.html) · [Rust](l235-44-practice-reading-csv-and-producing-predictions-from-command-line/src/main.rs)
- 236 · [histogram](l236-45-detect-feature-distribution-changes-by-comparing-interval-counts/visual.html) · [Rust](l236-45-detect-feature-distribution-changes-by-comparing-interval-counts/src/main.rs)
- 237 · [delayed labels](l237-45-check-released-model-predictions-against-new-known-answers/visual.html) · [Rust](l237-45-check-released-model-predictions-against-new-known-answers/src/main.rs)
- 238 · [tail latency](l238-45-measure-time-from-prediction-request-to-response/visual.html) · [Rust](l238-45-measure-time-from-prediction-request-to-response/src/main.rs)
- 239 · [alert](l239-45-warn-when-data-change-score-exceeds-threshold/visual.html) · [Rust](l239-45-warn-when-data-change-score-exceeds-threshold/src/main.rs)
- 240 · [monitoring](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/visual.html) · [Rust](l240-45-practice-monitoring-data-changes-errors-response-time-and-alerts/src/main.rs)
- 241 · [model selection](l241-46-project-compare-train-and-run-prediction-model/visual.html) · [Rust](l241-46-project-compare-train-and-run-prediction-model/src/main.rs)
- 242 · [error analysis](l242-47-project-compare-solution-methods-and-explain-errors/visual.html) · [Rust](l242-47-project-compare-solution-methods-and-explain-errors/src/main.rs)
- 359 · [hallucination / abstention](l359-80-hallucination/visual.html) · [Rust](l359-80-hallucination/src/main.rs)
- 365 · [refusal / over-refusal](l365-80-refusal/visual.html) · [Rust](l365-80-refusal/src/main.rs)

## 20. Attention and token selection

- 167 · [query projection](l167-31-transform-position-coords-into-search-query-vec/visual.html) · [Rust](l167-31-transform-position-coords-into-search-query-vec/src/main.rs)
- 168 · [attention score](l168-31-compare-query-with-position-key-by-multiplying-coords/visual.html) · [Rust](l168-31-compare-query-with-position-key-by-multiplying-coords/src/main.rs)
- 169 · [weighted sum](l169-31-calc-context-by-combining-value-vecs-with-weights/visual.html) · [Rust](l169-31-calc-context-by-combining-value-vecs-with-weights/src/main.rs)
- 170 · [scaled dot product](l170-31-calc-scaled-match-score-by-multiplying-query-and-key-then-dividing-sum/visual.html) · [Rust](l170-31-calc-scaled-match-score-by-multiplying-query-and-key-then-dividing-sum/src/main.rs)
- 171 · [softmax](l171-31-calc-probability-weights-by-exponentiating-scores-and-dividing-by-sum/visual.html) · [Rust](l171-31-calc-probability-weights-by-exponentiating-scores-and-dividing-by-sum/src/main.rs)
- 300 · [temperature](l300-71-temperature/visual.html) · [Rust](l300-71-temperature/src/main.rs)
- 324 · [top-k sampling](l324-71-top-k-sampling/visual.html) · [Rust](l324-71-top-k-sampling/src/main.rs)
- 301 · [nucleus sampling, top-p](l301-71-top-p/visual.html) · [Rust](l301-71-top-p/src/main.rs)
- 172 · [causal mask](l172-31-forbid-using-future-text-positions-in-context/visual.html) · [Rust](l172-31-forbid-using-future-text-positions-in-context/src/main.rs)
- 173 · [causal self-attention](l173-31-practice-query-key-matching-and-weighted-sums-of-values/visual.html) · [Rust](l173-31-practice-query-key-matching-and-weighted-sums-of-values/src/main.rs)
- 174 · [context vector](l174-32-build-each-position-context-from-other-positions-in-sequence/visual.html) · [Rust](l174-32-build-each-position-context-from-other-positions-in-sequence/src/main.rs)
- 337 · [attention sink](l337-73-attention-sink/visual.html) · [Rust](l337-73-attention-sink/src/main.rs)

## 21. Transformers and computer vision

- 175 · [residual connection](l175-32-calc-output-by-adding-original-input-to-transformed-output/visual.html) · [Rust](l175-32-calc-output-by-adding-original-input-to-transformed-output/src/main.rs)
- 275 · [residual stream](l275-65-residual-stream/visual.html) · [Rust](l275-65-residual-stream/src/main.rs)
- 176 · [layer normalization, LayerNorm](l176-32-normalize-coords-by-subtracting-mean-and-dividing-by-root-mean-square/visual.html) · [Rust](l176-32-normalize-coords-by-subtracting-mean-and-dividing-by-root-mean-square/src/main.rs)
- 322 · [pre-norm / post-norm](l322-73-pre-norm/visual.html) · [Rust](l322-73-pre-norm/src/main.rs)
- 177 · [feed-forward network, FFN](l177-32-calc-position-layer-output-by-weighted-coord-transformation/visual.html) · [Rust](l177-32-calc-position-layer-output-by-weighted-coord-transformation/src/main.rs)
- 178 · [post-norm Transformer block](l178-32-practice-context-mixing-input-addition-and-coord-transformation/visual.html) · [Rust](l178-32-practice-context-mixing-input-addition-and-coord-transformation/src/main.rs)
- 179 · [patchification](l179-33-extract-nonoverlapping-square-patches-from-square-image/visual.html) · [Rust](l179-33-extract-nonoverlapping-square-patches-from-square-image/src/main.rs)
- 180 · [patch attention](l180-33-mix-information-between-all-image-blocks-using-weights/visual.html) · [Rust](l180-33-mix-information-between-all-image-blocks-using-weights/src/main.rs)
- 181 · [attention pooling](l181-33-combine-image-block-information-into-one-summary-vec/visual.html) · [Rust](l181-33-combine-image-block-information-into-one-summary-vec/src/main.rs)
- 182 · [bidirectional attention](l182-34-calc-visible-context-by-summing-states-weighted-by-exponentiated-coord-scores/visual.html) · [Rust](l182-34-calc-visible-context-by-summing-states-weighted-by-exponentiated-coord-scores/src/main.rs)
- 321 · [cross-attention](l321-73-cross-attention/visual.html) · [Rust](l321-73-cross-attention/src/main.rs)
- 183 · [padding mask](l183-34-exclude-padding-positions-from-weighted-context/visual.html) · [Rust](l183-34-exclude-padding-positions-from-weighted-context/src/main.rs)
- 184 · [masked language modeling, MLM](l184-34-predict-hidden-text-piece-from-surrounding-context/visual.html) · [Rust](l184-34-predict-hidden-text-piece-from-surrounding-context/src/main.rs)

## 22. From the decoder to GPT training

- 185 · [positional embedding](l185-35-create-position-aware-text-vecs-by-adding-text-and-position-vecs/visual.html) · [Rust](l185-35-create-position-aware-text-vecs-by-adding-text-and-position-vecs/src/main.rs)
- 186 · [stable softmax](l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/visual.html) · [Rust](l186-35-calc-softmax-probability-weights-by-exponentiating-shifted-scores-then-dividing-by-sum/src/main.rs)
- 341 · [logit soft-capping](l341-73-logit-soft-capping/visual.html) · [Rust](l341-73-logit-soft-capping/src/main.rs)
- 187 · [causal context](l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/visual.html) · [Rust](l187-35-calc-past-context-by-summing-current-and-past-values-weighted-by-query-key-matches/src/main.rs)
- 277 · [FlashAttention and online softmax](l277-65-flash-attention/visual.html) · [Rust](l277-65-flash-attention/src/main.rs)
- 343 · [ring attention](l343-77-ring-attention/visual.html) · [Rust](l343-77-ring-attention/src/main.rs)
- 188 · [multi-head attention, MHA](l188-35-combine-contexts-from-several-query-key-comparisons/visual.html) · [Rust](l188-35-combine-contexts-from-several-query-key-comparisons/src/main.rs)
- 189 · [pre-norm decoder](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/visual.html) · [Rust](l189-35-calc-decoder-block-output-by-adding-past-context-and-transformed-normalized-values/src/main.rs)
- 190 · [shifted targets](l190-35-calc-next-token-loss-as-neg-log-of-target-probability-from-exponentiated-scores/visual.html) · [Rust](l190-35-calc-next-token-loss-as-neg-log-of-target-probability-from-exponentiated-scores/src/main.rs)
- 191 · [contextual embeddings](l191-35-calc-text-context-vecs-by-adding-position-and-weighted-past-context/visual.html) · [Rust](l191-35-calc-text-context-vecs-by-adding-position-and-weighted-past-context/src/main.rs)
- 192 · [greedy decoding](l192-35-convert-text-identifiers-to-context-then-to-next-token-scores/visual.html) · [Rust](l192-35-convert-text-identifiers-to-context-then-to-next-token-scores/src/main.rs)
- 193 · [output head](l193-35-train-output-weights-while-keeping-context-model-fixed/visual.html) · [Rust](l193-35-train-output-weights-while-keeping-context-model-fixed/src/main.rs)
- 320 · [weight tying, tied embeddings](l320-73-weight-tying/visual.html) · [Rust](l320-73-weight-tying/src/main.rs)
- 253 · [character-level GPT](l253-58-build-gpt-from-scratch/visual.html) · [Rust](l253-58-build-gpt-from-scratch/src/main.rs)

## 23. Corpora, scaling and evaluation

- 287 · [pre-training](l287-72-pre-training/visual.html) · [Rust](l287-72-pre-training/src/main.rs)
- 291 · [scaling laws](l291-72-scaling-laws/visual.html) · [Rust](l291-72-scaling-laws/src/main.rs)
- 278 · [HellaSwag completion scoring](l278-66-hellaswag/visual.html) · [Rust](l278-66-hellaswag/src/main.rs)
- 292 · [contamination / decontamination](l292-72-contamination/visual.html) · [Rust](l292-72-contamination/src/main.rs)
- 311 · [pass@1 / pass@k](l311-72-pass-at-k/visual.html) · [Rust](l311-72-pass-at-k/src/main.rs)

## 24. Modern blocks and attention variants

- 194 · [root mean square normalization, RMSNorm](l194-36-normalize-vec-scale-by-dividing-coords-by-root-mean-square-then-applying-weights/visual.html) · [Rust](l194-36-normalize-vec-scale-by-dividing-coords-by-root-mean-square-then-applying-weights/src/main.rs)
- 195 · [rotary position embedding, RoPE](l195-36-rotate-vec-coord-pair-by-token-position/visual.html) · [Rust](l195-36-rotate-vec-coord-pair-by-token-position/src/main.rs)
- 298 · [YaRN](l298-75-yarn/visual.html) · [Rust](l298-75-yarn/src/main.rs)
- 196 · [grouped-query attention, GQA](l196-36-reduce-context-computation-by-sharing-keys-and-values-across-query-groups/visual.html) · [Rust](l196-36-reduce-context-computation-by-sharing-keys-and-values-across-query-groups/src/main.rs)
- 197 · [query-key normalization, QK-Norm](l197-36-scale-query-and-key-vecs-by-their-root-mean-square/visual.html) · [Rust](l197-36-scale-query-and-key-vecs-by-their-root-mean-square/src/main.rs)
- 198 · [Swish gated linear unit, SwiGLU](l198-36-calc-gated-layer-output-as-silu-gate-times-up-value/visual.html) · [Rust](l198-36-calc-gated-layer-output-as-silu-gate-times-up-value/src/main.rs)
- 336 · [gated attention](l336-75-gated-attention/visual.html) · [Rust](l336-75-gated-attention/src/main.rs)
- 199 · [key-value cache, KV cache](l199-36-avoid-recomputing-past-context-by-reusing-saved-keys-and-values/visual.html) · [Rust](l199-36-avoid-recomputing-past-context-by-reusing-saved-keys-and-values/src/main.rs)
- 338 · [linear attention / delta rule](l338-75-linear-attention/visual.html) · [Rust](l338-75-linear-attention/src/main.rs)
- 200 · [mixture of experts, MoE](l200-36-calc-selected-branch-output-by-combining-two-chosen-branches/visual.html) · [Rust](l200-36-calc-selected-branch-output-by-combining-two-chosen-branches/src/main.rs)
- 295 · [dense model](l295-77-dense-model/visual.html) · [Rust](l295-77-dense-model/src/main.rs)
- 201 · [pre-norm block](l201-36-calc-sequence-block-output-by-normalizing-rotating-and-mixing-past-values-and-gated-features/visual.html) · [Rust](l201-36-calc-sequence-block-output-by-normalizing-rotating-and-mixing-past-values-and-gated-features/src/main.rs)

## 25. Weight adaptation and compression

- 202 · [low-rank adaptation, LoRA](l202-37-adapt-model-weights-by-multiplying-small-matrices-then-adding-result/visual.html) · [Rust](l202-37-adapt-model-weights-by-multiplying-small-matrices-then-adding-result/src/main.rs)
- 203 · [INT8 quantization](l203-37-compress-model-weights-by-scaling-and-rounding-to-eight-bit-integers/visual.html) · [Rust](l203-37-compress-model-weights-by-scaling-and-rounding-to-eight-bit-integers/src/main.rs)
- 314 · [8-bit floating point, FP8](l314-76-fp8/visual.html) · [Rust](l314-76-fp8/src/main.rs)
- 279 · [importance weighting, I-quants](l279-66-importance-quantization/visual.html) · [Rust](l279-66-importance-quantization/src/main.rs)
- 347 · [NormalFloat 4, NF4 / double quantization](l347-76-normalfloat-4/visual.html) · [Rust](l347-76-normalfloat-4/src/main.rs)
- 346 · [quantized low-rank adaptation, QLoRA](l346-76-qlora/visual.html) · [Rust](l346-76-qlora/src/main.rs)

## 26. Representations and interpretability

- 276 · [sparse autoencoder, SAE](l276-65-sparse-autoencoder/visual.html) · [Rust](l276-65-sparse-autoencoder/src/main.rs)
- 348 · [superposition](l348-74-superposition/visual.html) · [Rust](l348-74-superposition/src/main.rs)
- 349 · [monosemanticity / polysemanticity](l349-74-monosemanticity/visual.html) · [Rust](l349-74-monosemanticity/src/main.rs)
- 350 · [activation steering](l350-74-activation-steering/visual.html) · [Rust](l350-74-activation-steering/src/main.rs)
- 351 · [circuit tracing / attribution graph](l351-74-circuit-tracing/visual.html) · [Rust](l351-74-circuit-tracing/src/main.rs)
- 312 · [ablation study](l312-74-ablation-study/visual.html) · [Rust](l312-74-ablation-study/src/main.rs)
- 352 · [cross-layer transcoder, CLT](l352-74-cross-layer-transcoder/visual.html) · [Rust](l352-74-cross-layer-transcoder/src/main.rs)
- 353 · [natural language autoencoder, NLA](l353-74-natural-language-autoencoder/visual.html) · [Rust](l353-74-natural-language-autoencoder/src/main.rs)

## 27. From the base model to demonstrations

- 280 · [supervised fine-tuning, SFT](l280-67-supervised-fine-tuning/visual.html) · [Rust](l280-67-supervised-fine-tuning/src/main.rs)
- 281 · [instruction fine-tuning](l281-67-instruction-tuning/visual.html) · [Rust](l281-67-instruction-tuning/src/main.rs)
- 325 · [chat template](l325-78-chat-template/visual.html) · [Rust](l325-78-chat-template/src/main.rs)
- 310 · [zero-shot / few-shot](l310-78-zero-shot/visual.html) · [Rust](l310-78-zero-shot/src/main.rs)
- 290 · [synthetic data](l290-78-synthetic-data/visual.html) · [Rust](l290-78-synthetic-data/src/main.rs)
- 303 · [knowledge distillation](l303-78-distillation/visual.html) · [Rust](l303-78-distillation/src/main.rs)
- 356 · [weak-to-strong generalization](l356-78-weak-to-strong-generalization/visual.html) · [Rust](l356-78-weak-to-strong-generalization/src/main.rs)
- 282 · [reasoning fine-tuning](l282-67-reasoning-fine-tuning/visual.html) · [Rust](l282-67-reasoning-fine-tuning/src/main.rs)
- 302 · [chain of thought, CoT](l302-78-chain-of-thought/visual.html) · [Rust](l302-78-chain-of-thought/src/main.rs)
- 305 · [cold start](l305-78-cold-start/visual.html) · [Rust](l305-78-cold-start/src/main.rs)

## 28. Feedback and solution verification

- 283 · [preference fine-tuning](l283-68-preference-fine-tuning/visual.html) · [Rust](l283-68-preference-fine-tuning/src/main.rs)
- 288 · [post-training](l288-78-post-training/visual.html) · [Rust](l288-78-post-training/src/main.rs)
- 284 · [reinforcement learning from human feedback, RLHF](l284-68-rlhf/visual.html) · [Rust](l284-68-rlhf/src/main.rs)
- 307 · [Kullback–Leibler divergence, KL divergence](l307-79-kl-divergence/visual.html) · [Rust](l307-79-kl-divergence/src/main.rs)
- 285 · [direct preference optimization, DPO](l285-68-direct-preference-optimization/visual.html) · [Rust](l285-68-direct-preference-optimization/src/main.rs)
- 286 · [reinforcement learning with verifiable rewards, RLVR](l286-68-rlvr/visual.html) · [Rust](l286-68-rlvr/src/main.rs)
- 309 · [reward hacking](l309-79-reward-hacking/visual.html) · [Rust](l309-79-reward-hacking/src/main.rs)
- 304 · [rejection sampling](l304-79-rejection-sampling/visual.html) · [Rust](l304-79-rejection-sampling/src/main.rs)
- 308 · [group relative policy optimization, GRPO](l308-79-group-relative-policy-optimization/visual.html) · [Rust](l308-79-group-relative-policy-optimization/src/main.rs)
- 326 · [test-time compute, thinking budget](l326-79-test-time-compute/visual.html) · [Rust](l326-79-test-time-compute/src/main.rs)
- 354 · [process / outcome supervision, PRM / ORM](l354-79-process-outcome-supervision/visual.html) · [Rust](l354-79-process-outcome-supervision/src/main.rs)
- 355 · [self-verification / meta-verification](l355-79-self-verification/visual.html) · [Rust](l355-79-self-verification/src/main.rs)
- 357 · [CoT faithfulness](l357-79-cot-faithfulness/visual.html) · [Rust](l357-79-cot-faithfulness/src/main.rs)
- 358 · [CoT monitorability](l358-79-cot-monitorability/visual.html) · [Rust](l358-79-cot-monitorability/src/main.rs)

## 29. Behavior evaluation and tools

- 362 · [LLM-as-a-judge](l362-80-llm-as-a-judge/visual.html) · [Rust](l362-80-llm-as-a-judge/src/main.rs)
- 363 · [position bias](l363-80-position-bias/visual.html) · [Rust](l363-80-position-bias/src/main.rs)
- 364 · [sycophancy](l364-80-sycophancy/visual.html) · [Rust](l364-80-sycophancy/src/main.rs)
- 360 · [tool use / tool calling](l360-80-tool-use/visual.html) · [Rust](l360-80-tool-use/src/main.rs)
- 366 · [indirect prompt injection](l366-80-indirect-prompt-injection/visual.html) · [Rust](l366-80-indirect-prompt-injection/src/main.rs)
- 361 · [single-agent / multi-agent](l361-80-single-multi-agent/visual.html) · [Rust](l361-80-single-multi-agent/src/main.rs)

## 30. Model serving

- 255 · [prefill and decode](l255-60-prefill-and-decode-window/visual.html) · [Rust](l255-60-prefill-and-decode-window/src/main.rs)
- 331 · [PagedAttention](l331-81-pagedattention/visual.html) · [Rust](l331-81-pagedattention/src/main.rs)
- 332 · [prefix caching](l332-81-prefix-caching/visual.html) · [Rust](l332-81-prefix-caching/src/main.rs)
- 333 · [continuous batching](l333-81-continuous-batching/visual.html) · [Rust](l333-81-continuous-batching/src/main.rs)
- 334 · [TTFT / ITL / TPOT](l334-81-ttft-itl-tpot/visual.html) · [Rust](l334-81-ttft-itl-tpot/src/main.rs)
- 319 · [throughput](l319-81-throughput/visual.html) · [Rust](l319-81-throughput/src/main.rs)

## 31. Long-term memory and experts

- 256 · [partial RoPE and shared KV](l256-60-partial-rope-and-shared-kv/visual.html) · [Rust](l256-60-partial-rope-and-shared-kv/src/main.rs)
- 296 · [multi-head latent attention, MLA](l296-75-multi-head-latent-attention/visual.html) · [Rust](l296-75-multi-head-latent-attention/src/main.rs)
- 339 · [hybrid attention](l339-75-hybrid-attention/visual.html) · [Rust](l339-75-hybrid-attention/src/main.rs)
- 257 · [compressed memory](l257-60-compress-and-select-memory/visual.html) · [Rust](l257-60-compress-and-select-memory/src/main.rs)
- 335 · [DeepSeek Sparse Attention, DSA / Lightning Indexer](l335-75-dsa/visual.html) · [Rust](l335-75-dsa/src/main.rs)
- 258 · [cache reuse](l258-60-share-cache-across-layers/visual.html) · [Rust](l258-60-share-cache-across-layers/src/main.rs)
- 259 · [manifold-constrained hyper-connections, mHC](l259-60-mix-residual-streams/visual.html) · [Rust](l259-60-mix-residual-streams/src/main.rs)
- 260 · [Engram](l260-60-recall-ngram-memory/visual.html) · [Rust](l260-60-recall-ngram-memory/src/main.rs)
- 261 · [expert routing](l261-60-route-token-to-experts/visual.html) · [Rust](l261-60-route-token-to-experts/src/main.rs)
- 294 · [active parameters](l294-77-active-parameters/visual.html) · [Rust](l294-77-active-parameters/src/main.rs)
- 323 · [expert load balancing / auxiliary loss](l323-77-expert-load-balancing/visual.html) · [Rust](l323-77-expert-load-balancing/src/main.rs)
- 318 · [expert parallelism, EP](l318-77-expert-parallelism/visual.html) · [Rust](l318-77-expert-parallelism/src/main.rs)
- 344 · [all-to-all, dispatch / combine](l344-77-all-to-all/visual.html) · [Rust](l344-77-all-to-all/src/main.rs)

## 32. Multimodal input and DeepSeek-V4.1-Flash-1214

- 262 · [patch merging](l262-60-merge-image-patches/visual.html) · [Rust](l262-60-merge-image-patches/src/main.rs)
- 342 · [Pan &amp; Scan](l342-82-pan-scan/visual.html) · [Rust](l342-82-pan-scan/src/main.rs)
- 263 · [speculative decoding](l263-60-verify-draft-tokens/visual.html) · [Rust](l263-60-verify-draft-tokens/src/main.rs)
- 297 · [multi-token prediction, MTP](l297-82-multi-token-prediction/visual.html) · [Rust](l297-82-multi-token-prediction/src/main.rs)
- 264 · [DeepSeek-V4.1-Flash-1214 architecture](l264-60-trace-deepseek-v41-flash/visual.html) · [Rust](l264-60-trace-deepseek-v41-flash/src/main.rs)

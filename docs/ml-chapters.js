/**
 * The Machine Learning Engineering chapters.
 *
 * This is the training half of the old AI Engineering bench: the
 * fine-tuning work, the tensor and autodiff machinery, and the MLOps
 * pipeline that takes a model from a notebook to a running service.
 *
 * The LLM half — the Claude API, the embeddings, the retrieval and the
 * agent loops — lives in `docs/llm-chapters.js`.
 *
 * Note: `docs/ai-lab-chapters.js` holds the older course structure used
 * by `ai-lab.html` and `docs/data/ai-course.json`. This file is the
 * chapter bank for the track-lab workbench, whose exercises live in
 * `docs/data/lab-track-ml-engineering.json` and carry the chapter names
 * below.
 */

/** The course card the catalog shows for this track. */
export const ML_COURSE = {
  name: 'The ML Bench: Training, Pipelines & Deployment',
  level: 'Intermediate',
  hours: 'About 32 hours',
  free: true,
  topics: [
    'Fine-tuning a model with LoRA',
    'Building the tensor and autodiff machinery',
    'The MLOps loop from data to deployment',
    'Airflow pipelines and data engineering',
    'Containers and microservices for ML',
    'Blue-green, canary and rolling releases',
    'Experiment tracking and the model registry'
  ],
  outcome: 'Build, train, serve and keep a machine learning model in production — and know which part of the system is actually the hard part.',
  needs: 'Some Python is assumed — functions, lists and dictionaries should be comfortable. No machine learning background is needed: the course builds the ideas from the arithmetic up, and everything runs on a laptop.',
  tools: [
    {
      name: 'PyTorch',
      purpose: 'The framework the labs are written against. It holds the tensors, the autograd engine and the layers, and it is the one thing you will use for everything from the first lab to the last.',
      download: 'https://pytorch.org/get-started/locally/',
      linkText: 'Free from pytorch.org',
      tutorial: [
        'Install it with "pip install torch" — pick the build that matches your machine if the plain one is slow.',
        'Open a terminal and run "python3 -c "import torch; print(torch.__version__)" to check it works.',
        'Make a tensor with "torch.tensor([[1.0, 2.0], [3.0, 4.0]])" and print its shape.',
        'Try "torch.randn(2, 3, requires_grad=True)" and then "tensor.sum().backward()" to watch the gradient appear.',
        'Run a tiny training loop: make a tensor, make a prediction, take the loss, call backward, step the optimiser.'
      ],
      code: 'import torch\n\nx = torch.randn(2, 3, requires_grad=True)\nloss = (x ** 2).sum()\nloss.backward()\n\nprint(x.grad)   # 2x, the gradient the engine worked out'
    },
    {
      name: 'NumPy',
      purpose: 'The array library underneath PyTorch and pandas. It is how the data is shaped before it reaches the model, and the tensor code in the minitorch labs is written against it.',
      download: 'https://numpy.org/install/',
      linkText: 'Install guide at numpy.org',
      tutorial: [
        'Install it with "python3 -m pip install numpy".',
        'Make an array with "np.array([[1, 2], [3, 4]])" and print its shape with ".shape".',
        'Try the arithmetic on the whole array at once: "arr * 2" doubles every element.',
        'Index a row and a column: "arr[0]" is the first row and "arr[:, 1]" is the second column.',
        'Install pandas and matplotlib as well, because the data work needs them: "pip install pandas matplotlib".'
      ],
      code: 'import numpy as np\n\narr = np.array([[1, 2], [3, 4]])\nprint(arr.shape)   # (2, 2)\nprint(arr * 2)     # [[ 2  4]\n                 #  [ 6  8]]'
    },
    {
      name: 'Apache Airflow',
      purpose: 'The scheduler the pipeline labs use. It is the standard way to say what runs, when it runs and what happens when a step fails.',
      download: 'https://airflow.apache.org/docs/apache-airflow/stable/howto/docker-compose/index.html',
      linkText: 'Install guide at airflow.apache.org',
      tutorial: [
        'Install it with "pip install apache-airflow" and run "airflow standalone" to get the local UI.',
        'Write a DAG in a Python file under "dags/" — the folder is watched, so a new file is a new pipeline.',
        'Give each task an "operator" that says what it does: BashOperator, PythonOperator, EmptyOperator.',
        'Set "start_date" and "schedule" on the DAG, and "retries" on a task.',
        'Trigger the DAG from the UI and watch the task squares turn from queued to running to done.'
      ],
      code: 'from airflow import DAG\nfrom airflow.operators.bash import BashOperator\n\nwith DAG("training", start_date=days_ago(1), schedule="@daily", catchup=False) as dag:\n    extract = BashOperator(task_id="extract", bash_command="python extract.py")\n    train = BashOperator(task_id="train", bash_command="python train.py")\n    extract >> train'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const ML_CHAPTERS = {
  'AI engineering': {
    goal: 'Fine-tune a pretrained model cheaply, and know why that works.',
    material: [
      {
        title: 'What fine-tuning changes',
        body: 'Fine-tuning continues the training of a pretrained model on your own data. The weights change, so the model learns a new behaviour rather than being told one, and the cost is far lower than training from scratch because only a small part of the model moves.',
        code: 'Full fine-tuning     every weight changes, most of the GPU time\nAdapter / LoRA       a small extra set of weights is trained\nPrompting           no weights change at all'
      },
      {
        title: 'Low-rank adaptation',
        body: 'LoRA works on the observation that the change a fine-tune makes to a weight matrix is often low rank. Instead of training the whole matrix, it trains two thin matrices whose product is the change, and adds that to the original weights.',
        code: 'W  is d x d, frozen\nA  is d x r, trained     A @ B is d x d and low rank\nB  is r x d, trained     r is much smaller than d\n\nW_effective = W + (alpha / r) * (A @ B)',
        chart: {
          kind: 'meters',
          title: 'How many parameters each method trains',
          caption: 'The adapter trains a small pair of matrices instead of the whole weight, which is what makes it cheap.',
          data: [
            { label: 'Full fine-tune', value: 100, max: 100, color: '#f92672' },
            { label: 'LoRA', value: 2, max: 100, color: '#95ffa4' },
            { label: 'Adapters', value: 4, max: 100, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Preparing the data',
        body: 'The examples are pairs of a prompt and the answer you want. The formatting has to match what the model saw in training, or the fine-tune is teaching it a new format at the same time as a new behaviour.',
        code: '{\n  "instruction": "Summarise the ticket in one line.",\n  "input": "Customer cannot log in after the update.",\n  "output": "Login is broken since the update."\n}\n\n# the template matters more than the data size'
      },
      {
        title: 'Training the adapter',
        body: 'Only the adapter weights are trainable, so the optimiser is much smaller and the memory needed for the gradients drops by a wide margin. The base model stays frozen and can be shared between many adapters.',
        code: 'from peft import LoraConfig, get_peft_model\n\nconfig = LoraConfig(\n    r=16,\n    lora_alpha=32,\n    target_modules=["q_proj", "v_proj"],\n    lora_dropout=0.05,\n    task_type="CAUSAL_LM",\n)\n\nmodel = get_peft_model(base_model, config)\nmodel.print_trainable_parameters()\n# trainable params: 0.4% of all params'
      }
    ],
    exam: 'Say what LoRA trains and why it is cheaper than a full fine-tune, and show the adapter configuration for a rank of sixteen.',
    outcome: 'You can adapt a pretrained model to your own data without the cost of training it from scratch.'
  },

  'AI engineering · Minitorch Labs': {
    goal: 'Build the machinery a deep learning framework is made of.',
    material: [
      {
        title: 'The shape of the thing',
        body: 'A framework is a tensor, an operation on a tensor, and a way to record what happened so the gradients can be worked out backwards. The labs build those three pieces in that order, from scalar arithmetic up to a convolutional network.',
        code: 'lab 1   scalar tensors and the basic operations\nlab 2   autograd: the backward pass\nlab 3   multi-dimensional tensors and broadcasting\nlab 4   parallelising the operations\nlab 5   the layers: convolution, pooling, softmax'
      },
      {
        title: 'The autodiff engine',
        body: 'Autograd works by recording each operation as a node in a graph. The forward pass builds the graph and the backward pass walks it from the output to the inputs, applying the chain rule at every step.',
        code: 'forward:\n    y = x * 2        # a node: out = x * 2, grad = 2\n\nbackward:\n    start with dL/dy = 1\n    walk the graph in reverse\n    dL/dx = dL/dy * dy/dx = 1 * 2 = 2'
      },
      {
        title: 'Tensors and broadcasting',
        body: 'A tensor is an n-dimensional array with a shape and a dtype. Operations broadcast: a smaller shape is repeated until it fits the larger one, which is why a vector of biases can be added to a whole matrix of inputs.',
        code: 'x = np.random.rand(32, 10)   # 32 examples, 10 features\nw = np.random.rand(10, 5)    # 10 inputs, 5 outputs\n\ny = x @ w        # (32, 10) @ (10, 5) -> (32, 5)\nb = np.random.rand(5)\n\nz = y + b        # (5,) broadcasts across the 32 rows'
      },
      {
        title: 'The layers',
        body: 'A convolution slides a small filter across the input and builds a new plane for each filter. Pooling reduces the size. Softmax turns a set of scores into a probability distribution that sums to one.',
        code: 'conv   y = W * x + b, W is (out_channels, in_channels, kh, kw)\npool   max or average over a window, stride 2\nsoftmax exp(s_i) / sum(exp(s))\n\nafter softmax: [0.1, 0.7, 0.1, 0.1]'
      },
      {
        title: 'Making it fast',
        body: 'The same maths written two ways gives two different speeds. Numba compiles the inner loops to machine code, and the rest of the work is in how the data is laid out in memory.',
        code: 'from numba import njit\n\n@njit\ndef dot(a, b):\n    total = 0.0\n    for i in range(a.shape[0]):\n        total += a[i] * b[i]\n    return total\n\n# the first call compiles it, the rest are fast'
      }
    ],
    exam: 'Explain how the backward pass works in the autodiff engine, write a broadcasted addition and say what a convolution does.',
    outcome: 'You know what is inside a deep learning framework and can write one of the pieces yourself.'
  },

  'MLOps': {
    goal: 'The loop that takes a model from a notebook to a service.',
    material: [
      {
        title: 'The problem with a notebook',
        body: 'A model trained in a notebook works on the machine it was trained on, with the data in the folder it was loaded from. MLOps is the set of practices that make the same model work for somebody else, on another machine, next month.',
        code: 'the notebook:   works here, now\nthe service:      works there, later, and someone else can run it'
      },
      {
        title: 'The stages',
        body: 'The loop has five stages. The data is prepared, the model is trained, it is evaluated, it is registered and deployed, and then the whole thing runs again on a schedule with the feedback from the last run.',
        code: 'prepare -> train -> evaluate -> register -> deploy -> monitor -> prepare\n\nand every stage is a script that runs the same way twice',
        chart: {
          kind: 'bar',
          title: 'The stages of the machine learning lifecycle',
          caption: 'Each stage feeds the next, and the loop runs again when the data drifts.',
          data: [
            { label: 'Collect', value: 1, color: '#65b2ff' },
            { label: 'Prepare', value: 2, color: '#95ffa4' },
            { label: 'Train', value: 3, color: '#ffb86c' },
            { label: 'Evaluate', value: 4, color: '#b9a6ff' },
            { label: 'Deploy', value: 5, color: '#63f2f1' },
            { label: 'Monitor', value: 6, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Serving behind an API',
        body: 'A model is served through an HTTP endpoint. The request carries the input, the endpoint runs the prediction and returns it. FastAPI is the usual choice because it reads the type hints and writes the documentation for you.',
        code: 'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n\nclass PredictRequest(BaseModel):\n    age: int\n    income: float\n\n@app.post("/predict")\ndef predict(request: PredictRequest):\n    features = [[request.age, request.income]]\n    probability = model.predict_proba(features)[0][1]\n    return {"probability": float(probability)}'
      },
      {
        title: 'Reproducibility',
        body: 'A training run has to be repeatable, which means the data, the code, the dependencies and the random seed all have to be recorded. The artifact that comes out is the model plus everything needed to rebuild it.',
        code: 'recorded for every run:\n  the data version\n  the code version\n  the dependency versions\n  the hyper-parameters\n  the random seed\n  the metrics'
      },
      {
        title: 'Monitoring after the release',
        body: 'A model in production degrades quietly: the data drifts, the feature pipeline breaks, a dependency changes. The monitoring has to watch the inputs as well as the outputs, because the inputs drift first.',
        code: 'watch:\n  input drift      the features have moved\n  output drift     the predictions have moved\n  the pipeline     is it still running\n  the latency      has it slowed down'
      },
      {
        title: 'Building the FastAPI service',
        body: 'The endpoint is the contract. A request model says what the caller must send and what the service will refuse; a response model says what comes back. Writing both down means the shape of the API cannot drift away from the code that serves it.',
        code: 'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title="Churn API", version="1.0.0")\n\nclass PredictRequest(BaseModel):\n    tenure_months: int = Field(ge=0, le=120)\n    monthly_charge: float = Field(gt=0)\n\nclass PredictResponse(BaseModel):\n    churn_probability: float\n    model_version: str\n\n@app.post("/v1/predict", response_model=PredictResponse)\ndef predict(request: PredictRequest):\n    if not model:\n        raise HTTPException(status_code=503, detail="model not loaded")\n    probability = model.predict_proba(features_of(request))[0][1]\n    return PredictResponse(churn_probability=float(probability), model_version=VERSION)'
      },
      {
        title: 'Validating the request',
        body: 'Validation is the cheapest guard there is. A model given a negative tenure or a missing field does not fail politely; it returns a confident wrong number. The bounds are written in the request model, so a bad request is refused before the model ever sees it.',
        code: 'tenure_months: int = Field(ge=0, le=120)   # 422 if outside\nmonthly_charge: float = Field(gt=0)      # 422 if zero or negative\n\n# 422 means the request was malformed\n# 503 means the service is up but the model is not loaded'
      },
      {
        title: 'The model registry',
        body: 'A registry is a catalogue of the models you have built, with their versions, their metrics and the stage each one is at. The service does not load a file from disk; it asks the registry which version is in production and loads that.',
        code: 'stages:  None -> Staging -> Production -> Archived\n\n# the model in production is a name and a version, not a file\nmodel_uri = "models:/churn-classifier/Production/3"\n\n# promoting to Production is what makes it live'
      },
      {
        title: 'Feature stores',
        body: 'A feature store keeps the inputs in one place so the training pipeline and the serving pipeline read the same definitions. That is the point: when the two compute features differently, the model is trained on one thing and served another, and the accuracy drops for no visible reason.',
        code: '# the same definition, read twice\nfeatures = store.get_online_features(entities, feature_refs)\nfeatures = store.get_historical_features(entities, feature_refs)\n\n# offline for training, online for serving'
      },
      {
        title: 'Ray and distributed training',
        body: 'When the model does not fit on one machine, the work is split across many. Ray is a scheduler that places tasks on the cluster and passes the data between them. The parts of the code that have to stay together are the actors; the parts that can be split are the tasks.',
        code: '@ray.remote\ndef train_on_partition(shard):\n    model = train(shard)\n    return model\n\nresults = ray.get([train_on_partition.remote(s) for s in shards])'
      },
      {
        title: 'Ray Serve for serving',
        body: 'Ray Serve deploys the model as a service with its own replicas, autoscaling and routing. The model object is the unit of deployment: it is loaded once, kept warm and copied across the replicas, so a request does not pay the loading cost.',
        code: '@serve.deployment\n@serve.bind(num_replicas=2, autoscaling_config={"min_replicas": 1, "max_replicas": 8})\nclass ChurnModel:\n    def __init__(self):\n        self.model = load("churn.pkl")\n\n    async def __call__(self, request):\n        return {"churn_probability": float(self.model.predict(request.data)[0][1])}'
      },
      {
        title: 'Drift, and how it is measured',
        body: 'Drift is a change in the data, not in the model. It is measured by comparing the distribution of the live inputs against the distribution the model was trained on. The statistic is chosen by the shape of the data: a mean shift for a normal feature, a population stability index for a binned one.',
        code: 'train:  mean age 42.1, std 13.4\nlive:   mean age 47.8, std 19.2\n\n# the age distribution has moved, so the model sees\n# a population it was never fitted to\n\n# the response can drift too: accuracy falls while the inputs look the same'
      },
      {
        title: 'Putting drift on a dashboard',
        body: 'Drift is only useful as an alert. Prometheus scrapes the live feature statistics, Evidently compares them against the reference set, and the alert fires when the comparison crosses a threshold. The threshold is a decision about how much drift costs, not a measurement.',
        code: 'prometheus  scrapes the live feature stats\n            |\n            v\n          evidently  compares live against reference\n            |\n            v\n       alert when psi > 0.2 for 3 hours'
      },
      {
        title: 'Versioning the API',
        body: 'A model change is a contract change. The version goes in the path, so `/v1/predict` and `/v2/predict` can run side by side while the callers move over one at a time. Without that, every deployment is an outage for whoever calls the service.',
        code: '/v1/predict   the old shape, still answering\n/v2/predict   the new shape\n\n# run both, move the traffic, then take v1 down'
      },
      {
        title: 'Securing the endpoint',
        body: 'An inference gateway is exposed to the internet, so it needs the same treatment as any other public service: authentication in front of it, rate limits behind it, and a limit on how big a request body can be. The model should never be reachable except through the gateway.',
        code: 'client -> nginx -> jwt check -> rate limit -> fastapi -> model\n\n# the model port is not exposed outside the private network'
      },
      {
        title: 'Batch work with PySpark',
        body: 'Not every prediction is a request. Scoring a million rows overnight is batch work, and Spark is the tool for it: the data is read once and partitioned, the model is loaded once per executor, and the output is written as a single dataset rather than a million responses.',
        code: 'df = spark.read.parquet("features/")\nscored = df.withColumn("prediction", predict_udf(struct(*feature_cols)))\nscored.write.mode("overwrite").parquet("scored/")'
      },
      {
        title: 'Load testing the service',
        body: 'A model service has two limits: the CPU the inference takes, and the queue in front of it. Load testing finds where the second one starts to build. The measurement that matters is the latency at the tail, not the average, because a slow tail is what a user notices.',
        code: 'p95 latency   what 95% of requests finish under\np99 latency   the tail, where the queue shows\nerror rate    what the service refuses'
      },
      {
        title: 'The CI/CD path',
        body: 'The pipeline that deploys a model has the same shape as any other: build the image, push it, run the tests against it, and roll it out. The extra step is the model check — the new version has to beat the live one on a held-out set before it is allowed to take traffic.',
        code: 'build -> test -> evaluate against the live model -> canary -> full\n\n# the deploy is blocked if the new model scores lower'
      },
      {
        title: 'What "the same model" has to mean',
        body: 'A model that runs twice on the same data is not reproducible unless the environment is pinned. The lock file, the container digest and the random seed are the three things that decide whether a run can be repeated a year later.',
        code: 'requirements.txt / poetry.lock    the exact versions\ndocker image digest                 sha256:..., not "latest"\nrandom seed                        seed=42\n\n# and the data itself is versioned, not just the code'
      },
      {
        title: 'The training script as a function',
        body: 'The training script should take its settings as arguments and write its results out, with no hidden state. Then the same script runs in a notebook, on a laptop and on a cluster without changing.',
        code: 'def train(data_path, params):\n    data = load(data_path)\n    features, target = split(data)\n    model = build(params)\n    model.fit(features, target)\n    return model, evaluate(model, features, target)\n\n# then:\n#   python train.py --data data/v3/ --params params.yaml',
      },
      {
        title: 'The data version',
        body: 'Data changes silently. The answer is to give each snapshot a version and to record which one trained which model, so a question about a prediction can be traced back to the exact rows that produced it.',
        code: 'data/\n  v1/  2026-03-01  1.2M rows\n  v2/  2026-06-01  1.4M rows\n\nmanifest.json records the checksum of each file,\nthe row count and the time it was produced.'
      },
      {
        title: 'Data validation',
        body: 'A schema check on the data catches the failures that would otherwise show up as a bad model. Column types, null rates, ranges and category values are all checked before training starts.',
        code: 'from pandera import DataFrameSchema, Column\n\nschema = DataFrameSchema({\n    "age": Column(int, checks=Column.isin(range(18, 100))),\n    "tenure": Column(int, nullable=False),\n    "plan": Column(str, checks=Column.isin(["basic", "plus", "pro"])),\n})\n\nschema.validate(df)   # raises on a bad row',
      },
      {
        title: 'Leakage and how it happens',
        body: 'Leakage is information from the future reaching the training set, and it is the most common reason a model looks perfect in the notebook and fails in production. Splitting on time rather than at random stops most of it.',
        code: 'WRONG:  train_test_split(df)        mixes the future into the past\nRIGHT:  split by time, train on the past\n\n# and a feature computed on the whole dataset is a leak,\neven if the label itself is clean'
      },
      {
        title: 'The metrics you actually track',
        body: 'Accuracy is only right when the classes are balanced and the cost of the mistake is even. A classifier that predicts the majority class every time can be highly accurate and completely useless.',
        code: 'accuracy     right when the classes are balanced\nprecision     of the ones you flagged, how many were right\nrecall        of the real ones, how many you found\nF1            the balance of the two\nAUC-ROC       ranking quality across all thresholds\n\nFor churn: the cost of missing a churner is not the\ncost of calling a loyal customer a churner.'
      },
      {
        title: 'Choosing a threshold',
        body: 'The model gives a probability. Turning that into a decision needs a threshold, and the right one depends on the cost of each kind of mistake and on how many predictions a human can review.',
        code: 'default threshold: 0.5        the model library\'s choice\ncost-based:       0.8        when a false positive is expensive\nvolume-based:     0.62       when only 200 cases a month can be reviewed\n\n# a threshold is a business decision, not a modelling one'
      },
      {
        title: 'The evaluation set and the test set',
        body: 'The training set fits the model, the validation set picks the hyper-parameters, and the test set is touched once. A model selected on the test set has been fitted to the test set, and the reported number is optimistic.',
        code: 'train      fit the weights\nvalidation choose the hyper-parameters\ntest       the final number, used once\n\n# in production, the test set becomes the monitoring\n# baseline: the reference the live data is compared against'
      },
      {
        title: 'Hyper-parameter search',
        body: 'A search runs many training jobs and keeps the best by a metric. Optuna is the usual choice because it samples intelligently rather than trying a grid, and it writes the trials to a database so a search can be resumed.',
        code: 'def objective(trial):\n    lr = trial.suggest_float("learning_rate", 1e-5, 1e-2, log=True)\n    depth = trial.suggest_int("max_depth", 3, 12)\n    model = train(lr=lr, depth=depth)\n    return evaluate(model)["auc"]\n\nstudy = optuna.create_study(direction="maximize")\nstudy.optimize(objective, n_trials=50)',
      },
      {
        title: 'The pipeline as a DAG',
        body: 'A pipeline is a set of steps with dependencies between them. Airflow expresses that as a DAG, and the scheduler runs each step when its parents have finished. The failure handling is the reason to use it: a step that failed yesterday can be retried without re-running the whole thing.',
        code: 'from airflow import DAG\nfrom airflow.operators.python import PythonOperator\n\nwith DAG("training", schedule_interval="0 2 * * *", catchup=False) as dag:\n    extract = PythonOperator(task_id="extract", python_callable=extract_data)\n    train  = PythonOperator(task_id="train",  python_callable=train_model)\n    deploy = PythonOperator(task_id="deploy", python_callable=deploy_model)\n\n    extract >> train >> deploy'
      },
      {
        title: 'The container image',
        body: 'The serving image holds the code, the model and the pinned dependencies, and nothing else. The model is baked in or pulled at start-up from the registry, and the image is tagged with the model version so the two cannot drift apart.',
        code: 'FROM python:3.11-slim\nWORKDIR /app\n\nCOPY requirements.lock .\nRUN pip install --no-cache-dir -r requirements.lock\n\nCOPY app/ app/\nCOPY artifacts/model.pkl artifacts/model.pkl\n\nENV MODEL_VERSION=3\nEXPOSE 8000\nCMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]'
      },
      {
        title: 'The inference path in detail',
        body: 'Between the request and the prediction there is a feature pipeline, and it has to produce the same values the model was trained on. Feature computation at serving time is the usual place where the two paths quietly diverge.',
        code: 'request\n  -> validate\n  -> fetch features (feature store)\n  -> apply the same transforms as training\n  -> predict\n  -> respond\n\n# every step must be versioned with the model'
      },
      {
        title: 'Model observability',
        body: 'The service publishes its own metrics: how many requests, how slow, how many errors, and what the prediction distribution looks like. A request id ties a prediction back to the inputs that produced it, which is what makes a bad prediction investigable.',
        code: 'churn_requests_total{model_version="3"}\nchurn_request_duration_seconds (histogram)\nchurn_prediction_value (histogram)\nchurn_request_id (a label, or a log line)'
      },
      {
        title: 'Shadow and canary',
        body: 'Shadow deployment sends the live traffic to the new model as well and throws the answer away, so you see how it behaves without anyone depending on it. Canary gives a small share of the traffic to the new model and the rest to the old one. Both are ways of reducing the blast radius of a bad release.',
        code: 'shadow:   100% to old, 100% to new, only old answers\ncanary:   95% to old, 5% to new, both answer\n\n# the canary metric to watch is the business one,\n# not just the error rate'
      },
      {
        title: 'Rolling back',
        body: 'The old model version stays in the registry after it is replaced, and the deployment points at a version. Rolling back is therefore a one-line change rather than a rebuild, which is the reason to keep every version rather than only the live one.',
        code: 'model_uri = "models:/churn-classifier/Production/4"   # roll forward\nmodel_uri = "models:/churn-classifier/Production/3"   # roll back\n\n# rollback must be a thing you can do in a minute,\n# at three in the morning, without rebuilding anything'
      },
      {
        title: 'The cost of a mistake',
        body: 'Every extra step in the loop costs time and money. The mistake is to add all of them at once. A useful pipeline starts at the end: serve the model, then monitor it, then automate the training, and only then add the registry and the feature store.',
        code: 'stage 1:  a script that trains and saves a model\nstage 2:  a script that serves it\nstage 3:  a pipeline that trains on a schedule\nstage 4:  monitoring and alerts\nstage 5:  the registry, the feature store, the canary'
      },
      {
        title: 'The test pyramid for ML',
        body: 'Most of the tests are cheap ones on the data and the transformations. The model behaviour tests are few and slow, and the whole point is to keep the cheap ones catching most of the problems.',
        code: 'unit        the feature functions, the transforms\ndata tests   schema, nulls, ranges, uniqueness\ncontract      the request and response shapes\nmodel tests  a handful of golden predictions\nend to end   one request through the real service'
      },
      {
        title: 'The handover',
        body: 'The model is only finished when somebody who did not build it can run it. The README says how to train, how to serve and how to reproduce the numbers, and the model card says what the model is for, what it measured and what it must not be used for.',
        code: 'README    how to train, serve, reproduce\nmodel card  the intended use, the metrics,\n            the limits, the known failure modes'
      }
    ],
    exam: 'Name the five stages of the MLOps loop, write a FastAPI endpoint that serves a prediction and say what has to be recorded for a run to be repeatable.',
    outcome: 'You can take a model from a notebook to a service somebody else can call.'
  },

  'MLOps · Airflow Labs': {
    goal: 'Schedule and watch the work that feeds the model.',
    material: [
      {
        title: 'What Airflow is',
        body: 'Airflow is a scheduler for workflows. You write the steps as Python, declare the dependencies between them and Airflow works out the order, runs them on the schedule and retries the ones that fail.',
        code: 'from airflow import DAG\nfrom airflow.operators.python import PythonOperator\nfrom datetime import datetime\n\nwith DAG(\n    "daily-retrain",\n    schedule_interval="0 3 * * *",\n    start_date=datetime(2026, 1, 1),\n    catchup=False,\n) as dag:\n    extract = PythonOperator(task_id="extract", python_callable=extract_fn)\n    train = PythonOperator(task_id="train", python_callable=train_fn)\n\n    extract >> train'
      },
      {
        title: 'The DAG',
        body: 'A DAG is a directed acyclic graph of tasks. The `>>` operator says task A must finish before task B, and Airflow works out the schedule from that. A cycle is impossible, which is the point.',
        code: 'extract >> transform >> load >> train >> evaluate\n\n# a task with no upstream runs as soon as the schedule fires'
      },
      {
        title: 'ETL against object storage',
        body: 'The pattern is the same whatever the store. List the objects, read them, clean them and write them back somewhere else. The raw data is never overwritten, so a bad run can be replayed.',
        code: 'raw/2026-11-28/orders-01.csv  ->  cleaned/orders.parquet\n\n# the raw layer is append only and never edited'
      },
      {
        title: 'Retraining on a schedule',
        body: 'A model that was trained three months ago is a model for three months ago. A scheduled retraining job keeps the model current, and the same DAG shape is used to check the new model before it goes out.',
        code: 'schedule: 0 3 * * *\n\npull data -> train -> evaluate -> compare with the live model\n                                    |\n                             only deploy if it is better'
      }
    ],
    exam: 'Write a DAG with three tasks and the dependencies between them, and describe how a scheduled retraining job decides whether to deploy.',
    outcome: 'You can schedule a data pipeline and let it run itself.'
  },

  'MLOps · Data Engineering': {
    goal: 'Build the warehouse the model is trained on.',
    material: [
      {
        title: 'The three layers of the lakehouse',
        body: 'The medallion architecture is the usual shape. Bronze is the raw landing, exactly as it arrived. Silver is the cleaned and joined version. Gold is the shaped, aggregated table the model is trained from.',
        code: 'bronze  raw, as it arrived, append only\nsilver  cleaned, typed, joined, deduplicated\ngold   shaped for the model, aggregated'
      },
      {
        title: 'The star schema',
        body: 'A fact table holds the measurements and a dimension table holds the descriptions, and they are joined on the key. The fact table is wide and the dimension tables are narrow, and the queries stay fast.',
        code: 'fact_trips(trip_id, passenger_id, driver_id, started_at, distance, fare)\ndim_passenger(passenger_id, name, signup_date)\ndim_driver(driver_id, name, joined_date)\n\njoin on the id, filter on the dimension'
      },
      {
        title: 'A lakehouse',
        body: 'A data lakehouse keeps the files in object storage and adds a table layer over them, so you get the cheap storage of a lake with the transactions and the schema of a warehouse.',
        code: 's3://notes-lake/bronze/...\ns3://notes-lake/silver/...\ns3://notes-lake/gold/...\n\nread with SQL, write as files'
      },
      {
        title: 'Streaming events',
        body: 'A stream is a never-ending sequence of events that you read and act on as they arrive. Kafka holds the events, a consumer group divides them between the consumers, and the partition is the unit of parallelism.',
        code: 'producer -> topic -> partition -> consumer group\n\nkafka-topics --bootstrap-server localhost:9092 --list\nkafka-console-consumer --topic orders --from-beginning'
      }
    ],
    exam: 'Name the three layers of the medallion architecture, draw a star schema and say what a consumer group does.',
    outcome: 'You can lay out a data warehouse so the model is trained on something you can trace.'
  },

  'MLOps · Docker For MlOps': {
    goal: 'Package a model and its training into containers.',
    material: [
      {
        title: 'Two images, not one',
        body: 'A training image needs the data tools and the source code and is often large. A serving image needs only the runtime and the model file. Two images, built from one Dockerfile, keeps the serving image small.',
        code: 'FROM python:3.12 AS train\nCOPY . /src\nRUN python train.py\n\nFROM python:3.12-slim\nCOPY --from=train /src/model.joblib /app/model.joblib\nCOPY --from=train /src/serve.py /app/serve.py\nCMD ["python", "serve.py"]'
      },
      {
        title: 'Running the container',
        body: 'A container runs the model on a machine with nothing else installed, which is what makes the result the same everywhere. The port is published so the service can be reached from outside.',
        code: 'docker build -t notes-model:1.2.0 .\ndocker run -d -p 8000:8000 --name notes-model notes-model:1.2.0\n\ndocker logs -f notes-model\ndocker stats notes-model'
      },
      {
        title: 'Exit codes and restart policy',
        body: 'The exit code says how a container ended: zero for a clean finish, anything else for a failure. The restart policy decides what happens next, and `on-failure` with a maximum number of retries is the one that suits a training job.',
        code: "docker run --restart on-failure:3 trainer:latest\n\ndocker inspect --format='{{.State.ExitCode}}' trainer\n# 0 = finished cleanly, 137 = killed, 1 = the program raised"
      },
      {
        title: 'Volumes for the data',
        body: 'A training run reads data that lives outside the container. A volume mounts it in, so the container stays a clean artefact and the data is not copied into the image.',
        code: 'docker run --rm \\\n  -v /data/notes:/data:ro \\\n  -v /models:/models \\\n  trainer:latest --data /data --out /models'
      },
      {
        title: 'How Docker is put together',
        body: 'The daemon runs the containers and the client talks to it. The image is the filesystem and the instructions; the container is a running image with a writable layer on top. The daemon caches images, which is why the second build of a layer you have not changed takes no time.',
        code: 'docker client -> docker daemon -> container\n\nthe daemon holds:\n  the images\n  the containers\n  the networks\n  the volumes'
      },
      {
        title: 'Finding an image that already fits',
        body: 'Most of the time the base image is already built. The official images carry the framework and the CUDA runtime, and the machine-learning ones add the extra libraries. Finding the right one saves writing a Dockerfile that installs a gigabyte of wheels.',
        code: 'docker search mlflow\n\n# then look at what is inside before trusting it\ndocker run --rm mlflow:v2.16.2 python --version\n\n# the tag is the version: an unpinned tag is a moving target'
      },
      {
        title: 'Filtering by framework and GPU',
        body: 'The tags carry the framework and the hardware, so you can find the image that matches the machine. A CPU image on a GPU host wastes the GPU; a CUDA image on a CPU host will not start at all.',
        code: 'pytorch/pytorch:2.3.1-cuda12.1-cudnn8-runtime\ntensorflow/tensorflow:2.16.1-gpu\n\n# runtime for serving, full for training'
      },
      {
        title: 'Building a training image',
        body: 'The training image installs the dependencies first and the code last, so that changing the code does not invalidate the expensive layer above it. The layer cache is what makes a rebuild fast.',
        code: 'FROM pytorch/pytorch:2.3.1-cuda12.1-cudnn8-runtime\n\nWORKDIR /src\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nCOPY . .\nENTRYPOINT ["python", "train.py"]'
      },
      {
        title: 'Keeping the image small',
        body: 'A layer holds the files that were added to it, and a later layer cannot shrink an earlier one. So the cleanup has to happen in the same layer as the thing it removes. Deleting in a later layer leaves the bytes in the layer underneath.',
        code: 'RUN pip install --no-cache-dir -r requirements.txt \\\n && rm -rf /root/.cache /tmp/*\n\n# the rm has to be in the same RUN as the install\n# the order of the commands in one RUN does not matter'
      },
      {
        title: 'Versioning the image',
        body: 'The tag is how you say which model is running. A tag that changes without warning makes a rollback impossible, because the old tag already points at the new image. The tag has to be the version.',
        code: 'docker build -t registry/churn:2.4.1 .\ndocker push registry/churn:2.4.1\n\n# never: docker push registry/churn:latest\n# "latest" moves, and a rollback needs a name that does not'
      },
      {
        title: 'The lifecycle of a training container',
        body: 'A training container is a job, not a service. It is created, it runs to completion, it exits, and it is removed. The exit code is the result of the job, and it is the only thing that tells the scheduler whether the run succeeded.',
        code: 'created -> running -> exited (0) -> removed\n                  |\n                  +---- exited (non-zero) -> the scheduler retries'
      },
      {
        title: 'Graceful and forced shutdown',
        body: 'A graceful stop sends SIGTERM: the program gets the chance to finish the batch it is on, save its checkpoint and close its files. A forced stop sends SIGKILL and takes the process out immediately. A training job that is killed mid-epoch loses that epoch unless it checkpoints often.',
        code: 'docker stop --time 60 trainer    # SIGTERM, then SIGKILL after 60s\ndocker kill trainer                # SIGKILL right now\n\n# the stop timeout is how long the grace period is'
      },
      {
        title: 'Restart policies',
        body: 'A service that crashes should come back; a job that fails should not be retried forever. `on-failure` restarts only after a non-zero exit, and the number after it caps the attempts. `always` is for services, `unless-stopped` is for services that should survive a reboot.',
        code: '--restart on-failure:3   a job: retry three times, then stop\n--restart always          a service: keep coming back\n--restart no              neither'
      },
      {
        title: 'Mounting the model files',
        body: 'The model file is written by the training container and read by the serving container, so it has to be somewhere both can reach. A named volume is that somewhere: it lives on the host, it survives the container, and both containers mount the same path.',
        code: 'docker volume create models\n\ndocker run --rm -v models:/out trainer\ndocker run --rm -v models:/models -v ./serve.py:/app/serve.py server\n\n# both see the same file'
      },
      {
        title: 'Checkpoints and persistence',
        body: 'A checkpoint is the model as it was at a moment, written so that a run can be picked up where it stopped. It has to be on persistent storage, because the container filesystem goes away with the container.',
        code: 'every epoch:\n    torch.save(model.state_dict(), f"/checkpoints/epoch-{epoch}.pt")\n\n# and the run can resume from the last one\ntorch.load("/checkpoints/epoch-9.pt")'
      },
      {
        title: 'In-memory storage for preprocessing',
        body: 'Reading a dataset off disk is often slower than the arithmetic on it. A RAM disk holds the data in memory, so the training loop waits on nothing. The trade is that the data has to fit, and it has to be loaded there first.',
        code: 'docker run --rm \\\n  --mount type=tmpfs,destination=/scratch,tmpfs-size=8g \\\n  -v /data/notes:/data:ro \\\n  trainer --cache /scratch'
      },
      {
        title: 'Sharing the logs',
        body: 'A training run writes its logs to a file inside the container, where they disappear when the container is removed. Mounting the log directory out to the host keeps them, so two runs can be compared and the output of last night is still there in the morning.',
        code: 'docker run --rm \\\n  -v /var/log/trainer:/logs \\\n  trainer --log-dir /logs\n\n# the logs outlive the container'
      },
      {
        title: 'An event-driven architecture',
        body: 'The container is not the point; the reaction to an event is. A vehicle arrives, a message is published, a consumer reads it and writes to a store, and a dashboard reads the store. Each part scales on its own and each part can be replaced without touching the others.',
        code: 'vehicle -> broker -> consumer -> store -> dashboard\n\n# the broker is the seam: replace the consumer, keep the broker'
      },
      {
        title: 'Streaming the events',
        body: 'A stream is a sequence of events that never ends. The producer publishes them without waiting for anyone, the consumer group divides the partitions between its members, and the offset says how far a consumer has read. A consumer that dies resumes from the last committed offset.',
        code: 'kafka-topics --bootstrap-server localhost:9092 --list\nkafka-console-consumer --topic vehicle-events --from-beginning\n\n# the offset is the position in the partition'
      }
    ],
    exam: 'Write a multi-stage Dockerfile that trains a model and serves it, and say what the exit code of a container tells you.',
    outcome: 'You can package a model so that it runs the same way on every machine.'
  },

  'MLOps · Docker and Containerization': {
    goal: 'Break a machine learning system into services and ship each one.',
    material: [
      {
        title: 'Why microservices here',
        body: 'A machine learning system is really several systems: the training pipeline, the feature store, the serving API and the batch scorer. They change at different rates and scale differently, so they are separated.',
        code: 'training pipeline   changes often, runs rarely\nfeature store        changes rarely, read constantly\nserving API          changes often, read constantly\nbatch scorer        changes rarely, runs on a schedule'
      },
      {
        title: 'The service boundary',
        body: 'A service that owns one thing and exposes it over the network is the unit you deploy. The contract between them is an API, and the contract is what you version when one side changes.',
        code: 'POST /features\n  {user_id, items}\n  -> {feature_vector: [0.1, 0.7, ...]}\n\nPOST /predict\n  {feature_vector}\n  -> {prediction: 0.83}'
      },
      {
        title: 'Orchestrating them',
        body: 'Docker Compose brings a stack of services up on one machine, which is what a development environment needs. The infrastructure is written as code so the stack can be built the same way everywhere.',
        code: 'services:\n  api:\n    build: ./api\n    depends_on: [features, model]\n  features:\n    build: ./features\n  model:\n    build: ./model'
      },
      {
        title: 'A canary release',
        body: 'A canary puts a small share of the traffic onto the new version and watches it. If the error rate goes up, the traffic goes back to the old version and nothing else had to change.',
        code: 'upstream notes_api {\n    server notes_v1:8080;   # 95%\n    server notes_v2:8080;   # 5%, the canary\n}\n\n# then watch the error rate of each for a while'
      }
    ],
    exam: 'Name the four parts of a machine learning system, say which of them scale differently and describe how a canary release works.',
    outcome: 'You can split a machine learning system into services and release a change to part of it safely.'
  },

  'MLOps · MLOps Deployment Strategies': {
    goal: 'Release a new model without taking the service down.',
    material: [
      {
        title: 'The four strategies',
        body: 'Recreate tears the old version down and brings the new one up, so there is a gap. Rolling replaces the instances a few at a time. Blue-green runs both versions at once and switches the traffic. Canary sends a small share of the traffic to the new version first.',
        code: 'recreate     downtime, simple\nrolling      replaces a few at a time, no downtime\nblue-green   both live, switch the traffic\ncanary       a small share first, then all of it',
        chart: {
          kind: 'meters',
          title: 'How each release strategy moves the traffic',
          caption: 'Each one trades speed of rollback against the cost of running two versions at once.',
          data: [
            { label: 'Recreate', value: 100, max: 100, color: '#f92672' },
            { label: 'Rolling', value: 50, max: 100, color: '#ffb86c' },
            { label: 'Blue-green', value: 100, max: 100, color: '#65b2ff' },
            { label: 'Canary', value: 10, max: 100, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Blue-green with a load balancer',
        body: 'Both versions run at once and the balancer decides which one gets the traffic. Switching is a configuration change, so it takes a second and can be undone just as fast. The cost is that you run twice the capacity for a while.',
        code: 'upstream notes {\n    server notes_blue:8080;\n    server notes_green:8080;\n}\n\n# switch:\nupstream notes {\n    server notes_green:8080;\n    server notes_blue:8080;\n}\n\nnginx -s reload'
      },
      {
        title: 'Weighted traffic shifting',
        body: 'The traffic is split by weight rather than switched. It is how a canary is done and how an A/B test is run, and the weights can be changed while the service is running.',
        code: 'weights: { v1: 95, v2: 5 }\n# then: { v1: 50, v2: 50 } and finally { v1: 0, v2: 100 }\n\n# the same idea with a lambda alias:\n#   alias weighted: 5% to v2, 95% to v1'
      },
      {
        title: 'Choosing the weights',
        body: 'A canary starts small and grows as the numbers stay good. The rule is to start at about five percent, watch the error rate and the latency, and step up only if nothing moved.',
        code: '5%  for an hour     the error rate is the first thing to look at\n25% for an hour\n50%  for a day\n100% and retire the old version',
        chart: {
          kind: 'pie',
          title: 'A canary at ten per cent',
          caption: 'The new version carries a tenth of the traffic and the old version carries the rest. If the error rate stays flat, the weight goes up.',
          data: [
            { label: 'Canary', value: 10, color: '#95ffa4' },
            { label: 'Stable', value: 90, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Rolling back in a second',
        body: 'A rollback is only fast if the old version is still running. Blue-green keeps it alive behind the switch, so undoing the change is the same operation as making it: another configuration reload. A rolling deployment cannot do this, because the old instances are already gone.',
        code: '# the rollback is a config change, not a rebuild\nnginx -s reload\n\n# the old version was never taken down'
      },
      {
        title: 'Blue-green on AWS',
        body: 'On AWS the two versions are two Auto Scaling groups behind one load balancer. The target group is the switch: the traffic is pointed at one group, the other keeps running until it is proven unnecessary.',
        code: 'listener -> target group A (blue)\n         -> target group B (green)\n\n# switch by changing the listener rule\n# the other group stays warm until you remove it'
      },
      {
        title: 'Blue-green on Kubernetes',
        body: 'On Kubernetes the two versions are two Deployments. A Service points at one of them, and switching is changing the selector. The old Deployment is scaled to zero rather than deleted, so the rollback is one command.',
        code: 'kubectl patch service notes \\\n  -p \'{"spec":{"selector":{"version":"green"}}}\'\n\nkubectl scale deployment notes-blue --replicas=0'
      },
      {
        title: 'Serverless switching',
        body: 'A Lambda function has immutable versions, and an alias is a pointer that can be moved. The alias carries the traffic weight, so the canary is a number on the alias rather than a change to the function. Moving the alias is instant.',
        code: 'aws lambda create-alias --function-name notes \\\n  --function-version 3 --name live\n\naws lambda update-alias --function-name notes \\\n  --name live --routing-config "AdditionalVersionWeights={\\"3\\"=0.05}"'
      },
      {
        title: 'A canary with an application load balancer',
        body: 'An ALB canary is a rule with two target groups: one carries the bulk of the traffic and the other carries a small weight. The weight is a number in the rule, so it can be raised and lowered while the service keeps running.',
        code: 'listener rule:\n  target group stable   weight 95\n  target group canary   weight 5\n\n# the canary is a new target group with a new target'
      },
      {
        title: 'Weighted routing in Nginx',
        body: 'Nginx does the same thing with a weight on each server in the upstream. The weights do not have to add up to a hundred; they are relative. The split is checked at request time, so it works with any number of workers.',
        code: 'upstream notes {\n    server notes_v1:8080 weight=95;\n    server notes_v2:8080 weight=5;\n}\n\nnginx -s reload'
      }
    ],
    exam: 'Name the four deployment strategies, say what the cost of blue-green is and describe how you would step a canary up.',
    outcome: 'You can release a new model version with no downtime and roll it back in seconds.'
  },

  'MLOps · MLflow Labs': {
    goal: 'Track what you ran and keep the models you liked.',
    material: [
      {
        title: 'What a tracking server holds',
        body: 'MLflow records the runs: the parameters they were given, the metrics they produced and the artifacts they produced. The point is that a run is not a thing you remember — it is a thing you look up.',
        code: 'a run holds:\n  parameters   learning_rate=0.1, depth=6\n  metrics      logloss=0.31, accuracy=0.88\n  artifacts    model.pkl, confusion.png\n  tags         "baseline", "dataset=v3"'
      },
      {
        title: 'Logging a run',
        body: 'The API takes a run object, sets what you want on it and ends it. Autologging does the same thing for you when a library supports it, which saves a lot of typing.',
        code: 'import mlflow\n\nmlflow.set_experiment("notes-churn")\n\nwith mlflow.start_run(run_name="baseline") as run:\n    mlflow.log_param("learning_rate", 0.1)\n    mlflow.log_metric("logloss", 0.31)\n    mlflow.log_artifact("model.pkl")\n    run_id = run.info.run_id'
      },
      {
        title: 'Autologging',
        body: 'Autologging hooks into the training call and records the parameters and the metrics without you naming them. It is the difference between a tracking system people use and one they forget about.',
        code: 'import mlflow.sklearn\n\nmlflow.sklearn.autolog()   # every fit() is recorded from now on\n\nmodel = RandomForestClassifier().fit(X, y)'
      },
      {
        title: 'The model registry',
        body: 'The registry is the store of the models themselves, with their versions and the stage each one is in. A model moves from staging to production, and a rollback is a change of the stage rather than a rebuild.',
        code: 'client.create_registered_model("notes-churn")\nclient.create_model_version("notes-churn", "runs/abc/model.pkl", "1.0.0")\n\nclient.transition_model_version_stage(\n    "notes-churn", "1.0.0", "Production"\n)'
      },
      {
        title: 'Experiments and runs',
        body: 'An experiment is a question — "does the feature set help?" — and a run is one attempt at answering it. Every run belongs to exactly one experiment, and comparing two runs means comparing two attempts at the same question.',
        code: 'mlflow.set_experiment("notes-churn")\n\n# the experiment groups the runs that answer one question\n# the run is one attempt with its own parameters and metrics'
      },
      {
        title: 'Logging a metric over time',
        body: 'A metric logged once is a number. A metric logged on every epoch is a curve, and the curve is where the training problems show: a loss that will not go down, a validation score that stops rising while the training score keeps climbing.',
        code: 'with mlflow.start_run():\n    for epoch in range(100):\n        mlflow.log_metric("loss", loss, step=epoch)\n\n# the step is what makes it a curve'
      },
      {
        title: 'Evaluating a model',
        body: 'The evaluation step runs a set of validators over the model and writes down what it found. It is the check that stands between a model and production, and it belongs in the pipeline rather than in the notebook.',
        code: 'result = mlflow.evaluate(\n    model="models:/notes-churn/1",\n    data=validation_set,\n    targets="label",\n    model_type="classifier"\n)\n\n# the result carries the metrics and the charts'
      },
      {
        title: 'Serving from the registry',
        body: 'The model URI names a model, a version and a stage. The serving code loads by that URI, so the version in production is a name in a catalogue rather than a file somebody copied onto a server.',
        code: 'model = mlflow.pyfunc.load_model("models:/notes-churn/Production")\n\n# the URI is the contract between the training pipeline\n# and the serving service'
      },
      {
        title: 'Tracing a prompt experiment',
        body: 'A prompt is a parameter like any other, so it can be tracked the same way. The trace records the whole call — the prompt that went in, the model that answered, the tokens it cost and the tools it used — which is what makes a bad answer reproducible.',
        code: 'mlflow.genai.autolog()\n\nwith mlflow.start_run():\n    response = client.messages.create(\n        model="claude-sonnet-4-5",\n        max_tokens=1024,\n        messages=[{"role": "user", "content": question}],\n    )\n\n# the run holds the prompt, the answer, the tokens and the cost'
      },
      {
        title: 'Versioning a prompt',
        body: 'When a prompt changes, the change has to be a version rather than an edit. A prompt is part of the model, so it is tracked the way a model is: registered, given a number, and promoted through the same stages.',
        code: 'mlflow.genai.register_prompt(\n    name="support-answer",\n    template="Answer using only the handbook: {{text}}"\n)\n\n# then: support-answer/3'
      }
    ],
    exam: 'Log a run with a parameter, a metric and an artifact, and say what the model registry is for.',
    outcome: 'You can look up any run you have ever done and roll a model back by changing its stage.'
  },

};

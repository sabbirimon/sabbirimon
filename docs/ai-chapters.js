/**
 * The AI Lab chapters.
 *
 * The track's own exercise set — the AI engineering work, the MLOps
 * pipeline around it, the LLMOps observability, the embeddings, the
 * Claude work and the agent loops. Each chapter carries a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 *
 * Note: `docs/ai-lab-chapters.js` holds the older course structure used
 * by `ai-lab.html` and `docs/data/ai-course.json`. This file is the
 * chapter bank for the track-lab workbench, whose exercises live in
 * `docs/data/lab-track-ai-engineering.json` and carry the chapter names
 * below.
 */

/** The course card the catalog shows for this track. */
export const AI_COURSE = {
  name: 'The AI Bench: Engineering, MLOps, LLMOps & Agents',
  level: 'Intermediate',
  hours: 'About 55 hours',
  free: true,
  topics: [
    'Fine-tuning a model with LoRA',
    'Building the tensor and autodiff machinery',
    'Serving a model behind an API',
    'The MLOps loop from data to deployment',
    'Airflow pipelines and data engineering',
    'Containers and microservices for ML',
    'Blue-green, canary and rolling releases',
    'Experiment tracking and the model registry',
    'Observability, prompts and evaluation for LLMs',
    'Embeddings and vector search',
    'Retrieval-augmented generation',
    'Building with the Claude API and the SDK',
    'Agent loops, tool use and multi-agent systems'
  ],
  outcome: 'Build, train, serve and keep a model in production — and know which part of the system is actually the hard part.',
  needs: 'No prior machine learning experience needed, though Python is assumed. Everything runs on a laptop: the frameworks are free, and the model weights are small enough to train in a notebook.',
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
      name: 'Anthropic SDK',
      purpose: 'The official Python and TypeScript client for the Claude API. It is what the agents, tool-use and RAG labs call, and it handles the request format, the streaming and the tool-use loop for you.',
      download: 'https://github.com/anthropics/anthropic-sdk-python',
      linkText: 'Source and install notes on GitHub',
      tutorial: [
        'Install it with "pip install anthropic".',
        'Set your key with "export ANTHROPIC_API_KEY=..." before you run anything.',
        'Make a client with "client = Anthropic()" and send one message with "client.messages.create(...)".',
        'Print "response.content[0].text" to read the answer back, and "response.stop_reason" to see why it stopped.',
        'Add a tool to the request and check "response.stop_reason == "tool_use"", then run the tool and send the result back.'
      ],
      code: 'from anthropic import Anthropic\n\nclient = Anthropic()\nresponse = client.messages.create(\n    model="claude-sonnet-4-5",\n    max_tokens=512,\n    messages=[{"role": "user", "content": "In one sentence, what is an embedding?"}],\n)\nprint(response.content[0].text)'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const AI_CHAPTERS = {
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
      }
    ],
    exam: 'Log a run with a parameter, a metric and an artifact, and say what the model registry is for.',
    outcome: 'You can look up any run you have ever done and roll a model back by changing its stage.'
  },

  'LLMOps': {
    goal: 'Watch, version and evaluate an application built on a language model.',
    material: [
      {
        title: 'A language model app is not deterministic',
        body: 'The same prompt can give a different answer, so you cannot test the output against a fixed value. The output has to be judged, and that judging is a set of scores rather than a pass or a fail.',
        code: 'a unit test says: the output must be exactly "42"\nan evaluation says: the output must be accurate, complete\n               and on tone, judged on a scale'
      },
      {
        title: 'Tracing',
        body: 'A trace records the whole call: the prompt, the model, the answer, the cost and the latency. It is the only way to find out why a particular answer came out badly, and it is the backbone of every other part of LLMOps.',
        code: 'a trace holds:\n  the input\n  the model and its settings\n  the output\n  the tokens used and the cost\n  the latency\n  the tools that were called'
      },
      {
        title: 'Prompt management',
        body: 'A prompt is part of the code, so it belongs in version control with the tests beside it. A prompt registry holds the versions, the environment they were tested in and the score each one got.',
        code: 'a prompt version holds:\n  the text\n  the model and its settings\n  the dataset it was tested on\n  the score it got\n  who changed it and when'
      },
      {
        title: 'The three kinds of evaluation',
        body: 'Exact match is for a single right answer. Heuristic evaluation uses rules and regular expressions and is cheap. Model-as-judge asks a language model to score the answer against a rubric, which is the one that catches quality.',
        code: 'exact match     "the capital is Paris" -> exactly right\nheuristic       contains a number, is under a length\nmodel as judge   score 1-5 against a rubric',
        chart: {
          kind: 'pie',
          title: 'The three kinds of evaluation',
          caption: 'Each answers a different question. A change can improve one of them and make another worse.',
          data: [
            { label: 'Offline — the dataset', value: 1, color: '#65b2ff' },
            { label: 'Online — the live traffic', value: 1, color: '#95ffa4' },
            { label: 'Human — the judgement', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Experiments',
        body: 'An experiment runs a prompt over a dataset and records the scores, so two versions can be compared on the same data. Running the same experiment twice must give the same result, or nothing can be concluded from it.',
        code: 'dataset: 200 questions with their expected answers\n\nrun prompt_v3 against the dataset\nrun prompt_v4 against the same dataset\ncompare the two scores'
      }
    ],
    exam: 'Say why a language model output cannot be unit tested, name the three kinds of evaluation and describe what a trace holds.',
    outcome: 'You can watch a language model application, tell whether a change made it better and say why an answer was wrong.'
  },

  'Embeddings': {
    goal: 'Turn text into numbers you can search by meaning.',
    material: [
      {
        title: 'What an embedding is',
        body: 'An embedding is a list of numbers that stands for a piece of text, and texts that mean the same thing end up close together in that space. The distance between two vectors is then a measure of how similar the two texts are.',
        code: '"the cat sat on the mat"   -> [0.12, -0.44, 0.91, ...]\n"a cat was on the mat"      -> [0.14, -0.40, 0.89, ...]\n"the stock market fell"      -> [-0.7,  0.22, -0.15, ...]\n\nclose = similar',
        chart: {
          kind: 'meters',
          title: 'What the embedding measures',
          caption: 'The distance between two vectors stands for the similarity of the two texts. Closer means more alike.',
          data: [
            { label: 'Cat — cat', value: 0.12, max: 2, color: '#95ffa4' },
            { label: 'Cat — kitten', value: 0.31, max: 2, color: '#a7ff80' },
            { label: 'Cat — dog', value: 0.78, max: 2, color: '#ffb86c' },
            { label: 'Cat — car', value: 1.64, max: 2, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The model',
        body: 'A sentence transformer is trained to put related sentences near each other, and it gives you a fixed length vector for a piece of text. The model and the dimension are a pair: you have to use the same model at query time as at index time.',
        code: 'from sentence_transformers import SentenceTransformer\n\nmodel = SentenceTransformer("all-MiniLM-L6-v2")\n\nvectors = model.encode(["the cat sat on the mat", "a cat was on the mat"])\nprint(vectors.shape)   # (2, 384)'
      },
      {
        title: 'The vector database',
        body: 'A vector store holds the vectors and knows how to find the nearest ones. Qdrant is one, and it stores the payload alongside the vector so the result carries the text with it.',
        code: 'from qdrant_client import QdrantClient\n\nclient = QdrantClient(url="http://localhost:6333")\nclient.upsert(\n    collection_name="notes",\n    points=[PointStruct(id=1, vector=vectors[0].tolist(),\n                       payload={"text": "the cat sat on the mat"})],\n)\n\nhits = client.query(collection_name="notes", query_vector=vector, limit=5)'
      },
      {
        title: 'The pipeline',
        body: 'The pipeline is the same every time: chunk the documents, embed each chunk, store it with its metadata, and at query time embed the question and search for the nearest chunks. The chunking is the part that is easy to get wrong.',
        code: 'documents -> chunk -> embed -> store with metadata\nquestion   -> embed -> search -> nearest chunks\n\nchunks of about 300 words with an overlap of 50 is a common start'
      }
    ],
    exam: 'Say what an embedding is, how you would embed a question and search for it, and say which part of the pipeline is hardest to get right.',
    outcome: 'You can build a vector store and search it by meaning rather than by keyword.'
  },

  'Claude': {
    goal: 'Build with a large language model and put it in a real workflow.',
    material: [
      {
        title: 'The messages shape',
        body: 'Every call is a list of messages, and each one has a role. The system message sets the behaviour, the user message is the request and the assistant message is a previous answer you are continuing from.',
        code: 'messages = [\n    {"role": "system", "content": "You are a careful code reviewer."},\n    {"role": "user", "content": "Review this function."},\n]\n\nresponse = client.messages.create(\n    model="claude-sonnet-4-5",\n    max_tokens=1024,\n    messages=messages,\n)'
      },
      {
        title: 'The SDK',
        body: 'The Anthropic SDK is a thin wrapper over the API. The client is created once, the model is named on every call, and a max_tokens is always required — the API will not guess one.',
        code: 'from anthropic import Anthropic\n\nclient = Anthropic()\n\nmessage = client.messages.create(\n    model="claude-sonnet-4-5",\n    max_tokens=1024,\n    system="You are a careful code reviewer.",\n    messages=[{"role": "user", "content": "Review this function."}],\n)\n\nprint(message.content[0].text)'
      },
      {
        title: 'Structured output',
        body: 'Asking for JSON in the prompt is not the same as getting JSON. A tool with an input schema makes the model fill in the fields, and the result comes back validated against the schema.',
        code: 'tool = {\n    "name": "record_ticket",\n    "description": "Record a support ticket.",\n    "input_schema": {\n        "type": "object",\n        "properties": {\n            "summary": {"type": "string"},\n            "severity": {"type": "string", "enum": ["low", "high"]},\n        },\n        "required": ["summary", "severity"],\n    },\n}'
      },
      {
        title: 'Streaming',
        body: 'A long answer can be streamed so the user starts reading before it is finished. The SDK gives you the pieces as they arrive, and the whole answer is assembled at the end.',
        code: 'with client.messages.stream(\n    model="claude-sonnet-4-5",\n    max_tokens=1024,\n    messages=[{"role": "user", "content": "Write a short guide."}],\n) as stream:\n    for text in stream.text_stream:\n        print(text, end="", flush=True)'
      },
      {
        title: 'On-call with the model',
        body: 'The useful place for a model is the tedious part of an incident: reading the logs, summarising what changed, drafting the summary. The decisions about what to do still belong to the person on call.',
        code: 'the model does:  summarise the log, list the recent changes\nthe human does: decide what to change and whether to roll back'
      }
    ],
    exam: 'Make a call with the SDK, define a tool with an input schema and say where a model belongs in an incident and where it does not.',
    outcome: 'You can build an application on a large language model and put it inside a real workflow.'
  },

  'Claude Code': {
    goal: 'Use the coding agent in a way that a team can repeat.',
    material: [
      {
        title: 'Slash commands',
        body: 'A slash command is a saved prompt with a name. The built-in ones do the ordinary things, and a project command in `.claude/commands` is one everybody on the team can run.',
        code: '# .claude/commands/review.md\nReview the diff against $ARGUMENTS.\nFocus on correctness and on the error handling.\n\n# run it with\n/review the login flow'
      },
      {
        title: 'The context window',
        body: 'The agent reads files into a context window, and the window is finite. When it fills up, the older parts are compacted into a summary. Keeping the important things in a small file is what stops them being summarised away.',
        code: '# CLAUDE.md is read every session\n#   the commands, the conventions, the layout\n#   the things you would otherwise say every time\n\n# keep it short: everything in it costs context'
      },
      {
        title: 'Hooks',
        body: "A hook runs a command at a point in the agent's work — before a tool runs, after a file is written. That is where a rule that must never be broken belongs, because a hook is enforced rather than suggested.",
        code: '# .claude/settings.json\n{\n  "hooks": {\n    "PreToolUse": [\n      {\n        "matcher": "Bash",\n        "hooks": [{"type": "command",\n                   "command": "check-secrets.sh"}]\n      }\n    ]\n  }\n}'
      },
      {
        title: 'Plugins',
        body: 'A plugin packages commands, agents and hooks so a team can share a way of working. It is a directory with a manifest, and it can be installed from a repository.',
        code: 'notes-plugin/\n  .claude-plugin/plugin.json\n  commands/\n  agents/\n  hooks/\n\n{\n  "name": "notes-plugin",\n  "version": "1.0.0",\n  "description": "The team\'s review and release commands."\n}'
      }
    ],
    exam: 'Write a project slash command, say what belongs in the context file, and describe what a hook is for.',
    outcome: 'You can set the coding agent up so a whole team gets the same behaviour from it.'
  },

  'Claude architecture': {
    goal: 'Build an agent loop and put several agents together.',
    material: [
      {
        title: 'The agent loop',
        body: 'An agent is a loop: send the model what you know, read what it wants to do, do it, add the result, and go round again. The loop ends when the model stops asking for a tool.',
        code: 'messages = [{"role": "user", "content": "Fix the failing test."}]\n\nwhile True:\n    reply = client.messages.create(model=..., tools=tools, messages=messages)\n    if reply.stop_reason != "tool_use":\n        break\n    for block in reply.content:\n        if block.type == "tool_use":\n            result = run_tool(block.name, block.input)\n            messages.append({"role": "user", "content": [\n                {"type": "tool_result", "tool_use_id": block.id,\n                 "content": result}\n            ]})',
        chart: {
          kind: 'line',
          title: 'One turn of the agent loop',
          caption: 'The model is called, it asks for a tool, the tool runs, and the result goes back in. The loop ends when the model stops asking.',
          data: [
            { label: 'Think', value: 1, group: 'turn', color: '#65b2ff' },
            { label: 'Call a tool', value: 1, group: 'turn', color: '#65b2ff' },
            { label: 'Run the tool', value: 1, group: 'turn', color: '#65b2ff' },
            { label: 'Read the result', value: 1, group: 'turn', color: '#65b2ff' },
            { label: 'Answer', value: 1, group: 'turn', color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Tools',
        body: 'A tool is a name, a description and a schema for its input. The description is what the model reads to decide whether to use it, so it matters more than the implementation. The tool result goes back into the conversation as a user message.',
        code: 'tools = [{\n    "name": "read_file",\n    "description": "Read a file from the repository.",\n    "input_schema": {\n        "type": "object",\n        "properties": {"path": {"type": "string"}},\n        "required": ["path"],\n    },\n}]'
      },
      {
        title: 'The hub and the spokes',
        body: 'The coordinator pattern is the common one. A coordinator agent holds the plan and hands each step to a specialist, and the specialists do not talk to each other. The coordinator keeps the whole picture, which is what stops two agents doing the same work.',
        code: 'coordinator\n  -> researcher agent   (gathers the facts)\n  -> writer agent       (writes the summary)\n  -> reviewer agent     (checks it)\n\nthe specialists never talk to each other',
        chart: {
          kind: 'pie',
          title: 'The shape of a model hub',
          caption: 'The hub serves the same model to many spokes, so the weights are downloaded once and the adapters stay on the spoke.',
          data: [
            { label: 'Hub — shared weights', value: 1, color: '#65b2ff' },
            { label: 'Spokes — local adapters', value: 4, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'When to stop',
        body: 'A long-running agent needs a budget: a maximum number of steps, a maximum time and a maximum spend. Without one, a confused agent will keep going until something else stops it.',
        code: 'MAX_STEPS = 30\nMAX_SECONDS = 300\nMAX_COST_USD = 2.00\n\n# check the budget at the top of every pass'
      },
      {
        title: 'Rules that must not be broken',
        body: 'A system prompt is a suggestion and the model may reasonably do something else. Anything that must never happen belongs in a hook, which is code and is enforced. The difference matters when the cost of being wrong is high.',
        code: 'a prompt says:  "never write to the production database"\na hook does:   refuses the call, every time, and logs it'
      }
    ],
    exam: 'Write the agent loop, name the coordinator pattern and explain why a rule that must never be broken belongs in a hook rather than a prompt.',
    outcome: 'You can build an agent that uses tools, and you know where the boundaries of an agent belong.'
  },

  'Agents': {
    goal: 'Know what an agent is, and what it takes to make one work.',
    material: [
      {
        title: 'From a call to a loop',
        body: 'A single call asks a question and gets an answer. An agent calls in a loop, takes actions in the world and uses what happened as the next input. The agentic tools — Claude Code, Cursor, Copilot — are all this loop with a good set of tools attached.',
        code: 'one call:   question -> answer\nagent loop:  question -> action -> result -> action -> result -> answer'
      },
      {
        title: 'What the loop needs',
        body: 'Four things: a model that can decide, tools that do something, a way to feed the result back, and a stopping condition. Miss the last one and the agent runs until it runs out of money.',
        code: 'a model that can decide\na set of tools\nthe result fed back in\na stopping condition'
      },
      {
        title: 'How the weights move',
        body: 'Training is nine steps that repeat many times: predict, measure the error, work out which way each weight should move, move them a little, and repeat. The learning rate is how big each move is, and it is the setting that decides whether it converges or diverges.',
        code: '1. forward pass     prediction from the current weights\n2. loss             how wrong the prediction was\n3. backward pass    the gradient of the loss against each weight\n4. update           weight = weight - learning_rate * gradient\n5. repeat\n\ntoo big a learning rate diverges, too small converges slowly',
        chart: {
          kind: 'line',
          title: 'The loss over the training steps',
          caption: 'The loss falls quickly at first and then flattens. When it stops falling, more training is only costing time.',
          data: [
            { label: '0', value: 2.4, group: 'training loss', color: '#65b2ff' },
            { label: '100', value: 1.6, group: 'training loss', color: '#65b2ff' },
            { label: '200', value: 1.1, group: 'training loss', color: '#65b2ff' },
            { label: '300', value: 0.8, group: 'training loss', color: '#65b2ff' },
            { label: '400', value: 0.62, group: 'training loss', color: '#65b2ff' },
            { label: '500', value: 0.55, group: 'training loss', color: '#65b2ff' },
            { label: '0', value: 2.5, group: 'validation loss', color: '#95ffa4' },
            { label: '100', value: 1.7, group: 'validation loss', color: '#95ffa4' },
            { label: '200', value: 1.25, group: 'validation loss', color: '#95ffa4' },
            { label: '300', value: 1, group: 'validation loss', color: '#95ffa4' },
            { label: '400', value: 0.9, group: 'validation loss', color: '#95ffa4' },
            { label: '500', value: 0.95, group: 'validation loss', color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Tools are the point',
        body: 'A tool is a function the model may call: read a file, run a search, call an API. The description of the tool is what the model sees, so a vague description gives a wrong call. Give each tool a clear name, say what it does, and say what it returns.',
        code: '{\n  "name": "search_orders",\n  "description": "Search orders by customer id. Returns a list of {id, total, status}.",\n  "input_schema": { "type": "object", "properties": { "customer_id": { "type": "string" } } }\n}'
      },
      {
        title: 'The loop is bounded',
        body: 'Give the agent a budget of steps, a time limit, and a clear instruction to hand back to the human when it is not sure. An agent that never stops and never asks is the failure mode that makes people distrust agents.',
        code: 'max_steps: 12\nmax_tokens: 200_000\n\nif unsure:\n  return {"status": "needs_review", "reason": "..."}'
      },
      {
        title: 'Putting it together',
        body: 'The Anthropic SDK drives the loop: send the conversation and the tools, read back whether the model asked for a tool, run it, and send the result back. Each round trip is a step, and the loop ends when the model answers instead of asking for a tool.',
        code: 'import Anthropic from "@anthropic-ai/sdk";\n\nconst client = new Anthropic();\nconst res = await client.messages.create({\n  model: "claude-sonnet-4-5",\n  max_tokens: 1024,\n  tools: [searchOrdersTool],\n  messages: [{ role: "user", content: "Where is order A-42?" }]\n});\n// res.stop_reason === "tool_use" means the loop continues'
      }
    ],
    exam: 'Say what separates an agent from a single call, name the four things an agent loop needs and describe how the weights move during training.',
    outcome: 'You know what an agent is and what has to be true for one to work.'
  }
};

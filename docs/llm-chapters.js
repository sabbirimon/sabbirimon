/**
 * The LLM Engineering chapters.
 *
 * This is the application half of the old AI Engineering bench: the
 * Claude API, the embeddings, the retrieval layer and the agent loops.
 *
 * The training half — the fine-tuning work, the tensor and autodiff
 * machinery, and the MLOps pipeline — lives in `docs/ml-chapters.js`.
 *
 * Note: `docs/ai-lab-chapters.js` holds the older course structure used
 * by `ai-lab.html` and `docs/data/ai-course.json`. This file is the
 * chapter bank for the track-lab workbench, whose exercises live in
 * `docs/data/lab-track-llm-engineering.json` and carry the chapter names
 * below.
 */

/** The course card the catalog shows for this track. */
export const LLM_COURSE = {
  name: 'The LLM Bench: The Claude API, Retrieval & Agents',
  level: 'Intermediate',
  hours: 'About 23 hours',
  free: true,
  topics: [
    'Calling the Claude API with the Anthropic SDK',
    'Prompting that survives contact with a real model',
    'Embeddings and the vector store behind them',
    'Retrieval that puts the right chunk in the window',
    'Claude Code and the anatomy of a coding agent',
    'The Claude architecture behind the API',
    'Building an agent loop that terminates'
  ],
  outcome: 'Build applications on top of a large language model — retrieval, tool use and agent loops — and know how to reason about what the model does and does not know.',
  needs: 'Some Python is assumed — functions, lists and dictionaries should be comfortable. No machine learning background is needed: the course starts from a single API call and builds up from there.',
  tools: [
    {
      name: 'Anthropic SDK',
      purpose: 'The Python client for the Claude API. Every application lab in this track is written against it, so the request and response shapes are the ones you will meet in production.',
      download: 'https://docs.anthropic.com/en/api/client-sdks',
      linkText: 'Install guide at docs.anthropic.com',
      tutorial: [
        'Install it with "pip install anthropic".',
        'Set your key with "export ANTHROPIC_API_KEY=sk-ant-..." and never commit it to a repository.',
        'Make a client with "anthropic.Anthropic()" and send a message with "client.messages.create(...)".',
        'Print the reply with "message.content[0].text" — the response is a list of content blocks, not a string.',
        'Ask for the token counts with "message.usage" so you can watch what the request costs.'
      ],
      code: 'import anthropic\n\nclient = anthropic.Anthropic()\n\nmessage = client.messages.create(\n    model="claude-sonnet-4-5",\n    max_tokens=256,\n    messages=[{"role": "user", "content": "Name one HTTP status code for a missing resource."}],\n)\n\nprint(message.content[0].text)\nprint(message.usage.input_tokens, message.usage.output_tokens)'
    },
    {
      name: 'Chroma',
      purpose: 'The vector database the retrieval labs use. It stores embeddings, searches them by similarity, and gives you a collection you can query from Python without running a server.',
      download: 'https://docs.trychroma.com/docs/overview/introduction',
      linkText: 'Quickstart at docs.trychroma.com',
      tutorial: [
        'Install it with "pip install chromadb".',
        'Create a collection with "chromadb.Client().get_or_create_collection(\\"docs\\")".',
        'Add documents with "collection.add(documents=[...], ids=[...])" — every document needs an id.',
        'Search it with "collection.query(query_texts=[...], n_results=3)" and read the distances from the result.',
        'Delete it when you are done with "chromadb.Client().delete_collection(\\"docs\\")" so the next lab starts clean.'
      ],
      code: 'import chromadb\n\nclient = chromadb.Client()\ncollection = client.get_or_create_collection("docs")\n\ncollection.add(documents=["Chroma stores vectors."], ids=["a"])\n\nresult = collection.query(query_texts=["where are vectors kept?"], n_results=1)\nprint(result["documents"])'
    },
    {
      name: 'Claude Code',
      purpose: 'The coding agent you can point at a repository. It reads the code, makes the change and explains what it did — the same loop the agent labs build by hand.',
      download: 'https://docs.anthropic.com/en/docs/claude-code/overview',
      linkText: 'Docs at docs.anthropic.com',
      tutorial: [
        'Install it with "npm install -g @anthropic-ai/claude-code".',
        'Start it in a repository with "claude" and give it a small, specific task.',
        'Ask it to explain a file before changing it — the read step is where most of the accuracy comes from.',
        'Let it run the tests, then read the diff rather than trusting the summary.',
        'Keep the loop tight: one change, one test run, one look at the result.'
      ],
      code: 'claude\n\n> Explain what src/retrieval/chunk.ts does, then add a test for the empty-document case.\n> Run the test suite and show me the diff.'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const LLM_CHAPTERS = {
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

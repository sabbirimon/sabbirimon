const tutorial = (id, title, author, topics) => ({
  url: 'https://www.youtube.com/watch?v='+id, title, author, topics, provider: 'YouTube'
});

export const tutorials = [
  tutorial('nLRL_NcnK-4','Harvard CS50 Python','freeCodeCamp.org',['Python','Computer science']),
  tutorial('XKHEtdqhLK8','Python full course','Bro Code',['Python']),
  tutorial('8mAITcNt710','Harvard CS50 computer science','freeCodeCamp.org',['Computer science']),
  tutorial('xk4_1vDrzzo','Java full course','Bro Code',['Java','Computer science']),
  tutorial('-TkoO8Z07hI','C++ full course','Bro Code',['C and C++','Computer science']),
  tutorial('ZZ10b63xnQc','Docker for absolute beginners','KodeKloud',['Containers and DevOps']),
  tutorial('s_o8dwzRlu4','Kubernetes crash course','TechWorld with Nana',['Containers and DevOps','Kubernetes']),
  tutorial('uUupRagM7m0','Kubernetes from scratch: prerequisites','KodeKloud',['Kubernetes','Containers and DevOps']),
  tutorial('RGOj5yH7evk','Git and GitHub for beginners','freeCodeCamp.org',['Git','Containers and DevOps']),
  tutorial('HXV3zeQKqGY','SQL for beginners','freeCodeCamp.org',['SQL and data']),
  tutorial('fNk_zzaMoSs','Vectors: Essence of linear algebra','3Blue1Brown',['Math and AI']),
  tutorial('Ilg3g-GewQ5','But what is a neural network?','3Blue1Brown',['Math and AI']),
  tutorial('ok-plXXHlWw','HTML in 100 Seconds','Fireship',['Web development'])
];

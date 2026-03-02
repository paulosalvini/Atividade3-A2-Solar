const users = ["Alice", "Bob", "Charlie", "David"];

function findUserRuim(name: string) {
  let found = false;
  for (let i = 0; i < users.length; i++) {
    console.log("Checando..."); //seria um processamento
    if (users[i] === name) {
      found = true;
    }
  }
  return found;
}

findUserRuim("Alice");
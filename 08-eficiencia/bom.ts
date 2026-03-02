const usersSet = new Set(["Alice", "Bob", "Charlie", "David"]);

function findUserBom(name: string): boolean {
  return usersSet.has(name);
}

const usersArray = ["Alice", "Bob", "Charlie", "David"];
const found = usersArray.find(u => u === "Alice");

console.log(findUserBom("Alice"));
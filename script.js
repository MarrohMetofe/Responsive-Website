function greet(name) {
  if (!name || typeof name !== "string") {
    return "hello world";
  }
  return "hello " + name;
}

function getGreetingMessage() {
  return greet();
}

function logGreeting() {
  console.log(getGreetingMessage());
}

logGreeting();

if (typeof module !== "undefined" && module.exports) {
  module.exports = { greet, getGreetingMessage, logGreeting };
}

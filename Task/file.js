const { error } = require("console");
const { randomUUID } = require("crypto");
const fs = require("fs");
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Details Format
const taskDetails = {
  id: "",
  description: "",
  status: "",
  createdAt: "",
  updatedAt: "",
};

// Checks for messages in the terminal
rl.on("line", (line) => {
  const splitText = line.split(" ");
  const command = splitText.shift();

  if (command === "add") {
    const task = splitText.join(" ").trim();
    addTask(task);
    try {
      const data = fs.readFileSync("data.json");
      const jsonData = taskDetails;
      const dataParse = JSON.parse(data);
      dataParse.push(jsonData);
      fs.writeFile("data.json", JSON.stringify(dataParse), (error) => {
        if (error) return console.log(`Error fetching data: ${error}`);
        return console.log("Successfully added a new task!");
      });
    } catch (error) {
      const jsonData = [taskDetails];
      fs.writeFile("data.json", JSON.stringify(jsonData), (error) => {
        if (error) return console.log(`Error fetching data: ${error}`);
        return console.log("Successfully added a new task!");
      });
    }
  } else if (command === "list") {
    const task = splitText.join(" ").trim();
    if (task == "") {
      try {
        const data = fs.readFile("data.json", "utf-8", (error, data) => {
          const parsedData = JSON.parse(data);
          for (let i = 0; i < parsedData.length; i++) {
            const name_of_task = parsedData[i].description;
            const status = parsedData[i].status;
            const year = parsedData[i].createdAt.year;
            const month = parsedData[i].createdAt.month;
            const day = parsedData[i].createdAt.day;
            const id = parsedData[i].id;

            console.log(
              `\nNumber: ${
                i + 1
              }\nTask: ${name_of_task}\nStatus: ${status}\nDate: ${year} ${month} ${day}\nID: ${id}`
            );
          }
        });
      } catch (error) {
        return console.log(`Error fetching data: ${error}`);
      }
    } else if (task === "done") {
      const data = fs.readFileSync("data.json");
      const parsedData = JSON.parse(data);
      let result = 0;
      for (let i = 0; i < parsedData.length; i++) {
        if (parsedData[i].status === "done") {
          const name_of_task = parsedData[i].description;
          const status = parsedData[i].status;
          const year = parsedData[i].createdAt.year;
          const month = parsedData[i].createdAt.month;
          const day = parsedData[i].createdAt.day;
          const id = parsedData[i].id;

          console.log(
            `\nNumber: ${
              i + 1
            }\nTask: ${name_of_task}\nStatus: ${status}\nDate: ${year} ${month} ${day}\nID: ${id}`
          );
          result++;
        }
      }
      console.log(`\n${result} ${result === 1 ? "result" : "results"} found!`);
    } else if (task === "in-progress") {
      const data = fs.readFileSync("data.json");
      const parsedData = JSON.parse(data);
      let result = 0;
      for (let i = 0; i < parsedData.length; i++) {
        if (parsedData[i].status === "in-progress") {
          const name_of_task = parsedData[i].description;
          const status = parsedData[i].status;
          const year = parsedData[i].createdAt.year;
          const month = parsedData[i].createdAt.month;
          const day = parsedData[i].createdAt.day;
          const id = parsedData[i].id;

          console.log(
            `\nNumber: ${
              i + 1
            }\nTask: ${name_of_task}\nStatus: ${status}\nDate: ${year} ${month} ${day}\nID: ${id}`
          );
          result++;
        }
      }
      console.log(`\n${result} ${result === 1 ? "result" : "results"} found!`);
    } else if (task === "todo") {
      const data = fs.readFileSync("data.json");
      const parsedData = JSON.parse(data);
      let result = 0;
      for (let i = 0; i < parsedData.length; i++) {
        if (parsedData[i].status === "todo") {
          const name_of_task = parsedData[i].description;
          const status = parsedData[i].status;
          const year = parsedData[i].createdAt.year;
          const month = parsedData[i].createdAt.month;
          const day = parsedData[i].createdAt.day;
          const id = parsedData[i].id;

          console.log(
            `\nNumber: ${
              i + 1
            }\nTask: ${name_of_task}\nStatus: ${status}\nDate: ${year} ${month} ${day}\nID: ${id}`
          );
          result++;
        }
      }
      console.log(`\n${result} ${result === 1 ? "result" : "results"} found!`);
    }
  } else if (command === "update") {
    const number = splitText.shift();
    const task = splitText.join(" ").trim();
    const data = fs.readFileSync("data.json");
    const parsedData = JSON.parse(data);
    if (number > parsedData.length || number <= 0) {
      return console.log("Invalid number, try again.");
    } else if (task != "") {
      const oldTask = parsedData[number - 1].description;
      parsedData[number - 1].description = task;

      fs.writeFile("data.json", JSON.stringify(parsedData), (error) => {
        if (error) return console.log("Error fetching data: ", error);
        return console.log(`Updated number ${number} ${oldTask} to ${task}`);
        // Updated
      });
    }
  } else if (command === "delete") {
    const number = splitText.shift();
    const data = fs.readFileSync("data.json");
    const parsedData = JSON.parse(data);
    if (number > parsedData.length || number <= 0) {
      return console.log("Invalid number, try again!");
    } else {
      const oldTask = parsedData[number - 1].description;
      parsedData.splice([number - 1], 1);
      fs.writeFile("data.json", JSON.stringify(parsedData), (error) => {
        if (error)
          return console.log(`There was an error trying to delete `, error);
        return console.log(`You have removed ${number} ${oldTask}`);
      });
    }
  } else if (command === "mark-in-progress") {
    const number = splitText.shift();
    const data = fs.readFileSync("data.json");
    const parsedData = JSON.parse(data);
    if (number > parsedData.length || number <= 0) {
      return console.log("Invalid number, try again!");
    } else {
      const oldStatus = parsedData[number - 1].status;
      parsedData[number - 1].status = "in progress";
      fs.writeFile("data.json", JSON.stringify(parsedData), (error) => {
        if (error) return console.log(`There was an error fetching: ${error}`);
        return console.log(
          `Number ${number} status changed from ${oldStatus} to in progress`
        );
      });
    }
  } else if (command === "mark-done") {
    const number = splitText.shift();
    const data = fs.readFileSync("data.json");
    const parsedData = JSON.parse(data);
    if (number > parsedData.length || number <= 0) {
      return console.log("Invalid number, try again!");
    } else {
      const oldStatus = parsedData[number - 1].status;
      parsedData[number - 1].status = "done";
      fs.writeFile("data.json", JSON.stringify(parsedData), (error) => {
        if (error) return console.log(`There was an error fetching: ${error}`);
        return console.log(
          `Number ${number} status changed from ${oldStatus} to done`
        );
      });
    }
  } else if (command === "mark-todo") {
    const number = splitText.shift();
    const data = fs.readFileSync("data.json");
    const parsedData = JSON.parse(data);
    if (number > parsedData.length || number <= 0) {
      return console.log("Invalid number, try again!");
    } else {
      const oldStatus = parsedData[number - 1].status;
      parsedData[number - 1].status = "todo";
      fs.writeFile("data.json", JSON.stringify(parsedData), (error) => {
        if (error) return console.log(`There was an error fetching: ${error}`);
        return console.log(
          `Number ${number} status changed from ${oldStatus} to todo`
        );
      });
    }
  }
});

// Add new Task
function addTask(description) {
  const date = new Date();
  const dateFormat = {
    year: date.getUTCFullYear(),
    month: date.getMonth() + 1, // too lazy
    day: date.getUTCDate(),
  };
  taskDetails.id = randomUUID();
  taskDetails.description = description;
  taskDetails.status = "todo";
  taskDetails.createdAt = dateFormat;
  taskDetails.updatedAt = "";
}

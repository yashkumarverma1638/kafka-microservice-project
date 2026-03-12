const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({
  groupId: "notification-group",
});

async function run() {
  await consumer.connect();

  await consumer.subscribe({
    topic: "user-created",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log(
        `Consumer ${process.pid} received:`,
        message.value.toString(),
      );
    },
  });
}

run();

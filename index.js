const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// user : simpleDBuser
// pass: pKddCeyrhofSyCAy
const uri =
  "mongodb+srv://simpleDBuser:pKddCeyrhofSyCAy@cluster0.f78kgfp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect;

    const usersCollection = client.db("usersdb").collection("users");

    // get: all users
    app.get("/users", async (req, res) => {
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    // get: single user
    app.get("/users/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await usersCollection.findOne(query);
      res.send(result);
    });

    // post operation :
    app.post("/users", async (req, res) => {
      console.log("user in server side", req.body);
      const newUser = req.body;

      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    // update
    app.put("/users/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const user = req.body;

      const updatedDoc = {
        $set: {
          name: user.name,
          email: user.email,
        },
      };

      console.log(user);
      const options = { upsert: true };

      const result = await usersCollection.updateOne(
        filter,
        updatedDoc,
        options
      );
      res.send(result);
    });

    // Delete operation :
    app.delete("/users/:id", async (req, res) => {
      // console.log(req.params);
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await usersCollection.deleteOne(query);
      res.send(result);
    });

    // await client.db("admin").command({ ping: 1 });
    // console.log(
    //   "Pinged your deployment. You successfully connected to MongoDB!"
    // );
  } finally {
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Simple CRUD server is running");
});

app.listen(port, () => {
  console.log(`Simple CRUD server is running on ${port}`);
});

const product = require('./models/ProductSchema');
const express = require('express');
const app = express();

app.get("/products",(req,res))

app.post("/products",(req,res))

app.put("/products",(req,res))

app.put("/products/{pid}",(req,res))

		app.put("/products/{category}",(req,res))

		app.put("/products/{price}",(req,res))

        app.delete("/products",(req,res))

		app.delete("/products/{pid}",(req,res))

		app.delete("/products/{category}",(req,res))

		app.delete("/products/{price}",(req,res))

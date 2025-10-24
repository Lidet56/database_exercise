// === === Question 2 === ===
import express from "express";
import queries from "./utilities/query.js";
import { connectDB } from "./utilities/db.js";

// >==> creating tables <==<
const app = express();
const port = 1234;
const db = connectDB();

app.get("/install", (req, res, next) => {
  db.query(queries.productsQuery, (err) => {
    if (err) return next(err);

    db.query(queries.productDescriptionQuery, (err) => {
      if (err) return next(err);
    });

    db.query(queries.productPriceQuery, (err) => {
      if (err) return next(err);
    });

    db.query(queries.usersQuery, (err) => {
      if (err) return next(err);

      db.query(queries.ordersQuery, (err) => {
        if (err) return next(err);
        res.send("All Tables Created Successfully");
      });
    });
  });
});

// === === Question 3 === ===
app.use("/form", express.static("./public"));
app.use(express.urlencoded());

// >==> >==> inserting into tables <==< <==<
app.post("/add-product", (req, res, next) => {
  const f = req.body;

  // <>-<> products <>-=-<>
  db.query(
    queries.insertProductsQuery,
    [f.product_name, f.product_url],
    (err, products) => {
      if (err) return next(err);

      // <>-<> productDescription <>-=-<>
      db.query(
        queries.insertProductDescriptionQuery,
        [
          products.insertId,
          f.product_brief_description,
          f.product_description,
          f.product_img,
          f.product_link,
        ],
        (err) => {
          if (err) return next(err);
        }
      );

      // <>-<> productPrice <>-=-<>
      db.query(
        queries.insertProductPriceQuery,
        [products.insertId, parseFloat(f.starting_price), f.price_range],
        (err) => {
          if (err) return next(err);
        }
      );

      // <>-<> users <>-=-<>
      db.query(
        queries.insertUsersQuery,
        [f.user_name, f.user_password],
        (err, users) => {
          if (err) return next(err);

          // <>-<> orders <>-=-<>
          db.query(
            queries.insertOrdersQuery,
            [products.insertId, users.insertId],
            (err) => {
              if (err) return next(err);

              db.query(queries.showTablesQuery, (err, table) => {
                if (err) return next(err);
                res.send(table);
              });
            }
          );
        }
      );
    }
  );
});

app.use((err, _, res, __) => {
  console.log(err.message);
  res.status(500).send("Something went wrong on the server.");
});

app.listen(port, () => console.log(`server running on port ${port}`));
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
} from "@mui/material";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";


const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://localhost:3005/view/product")
      .then((res) => {
        console.log(res.data);   
        setProducts(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div><NavBar/>
    <div style={{ padding: "2rem" }}>
      <Grid container spacing={3}>
        {products.map((val, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card
              sx={{
                maxWidth: 300,
                borderRadius: 3,
                boxShadow: 4,
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: 8,
                },
              }}
            >
             
              <CardMedia
                component="img"
                height="200"
                image={val.image}
                alt={val.title}
                sx={{
                  objectFit: "contain",
                  padding: "1rem",
                  background: "#fafafa",
                }}
              />

             
              <CardContent>
                <Typography variant="subtitle1" fontWeight="bold" noWrap>
                  {val.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    height: 40,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {val.description}
                </Typography>
                <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                  ₹{val.price}
                </Typography>
              </CardContent>

             
              <CardActions sx={{ justifyContent: "space-between" }}>
                <Link to="/cart">
                <Button size="small" variant="contained" color="warning">
                  Add to Cart
                </Button>
                </Link>
                 <Link to="/Payment">
                <Button size="small" variant="outlined" color="primary">
                  Buy Now
                </Button>
                </Link>
                
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      
    </div>
    </div>
  );
};

export default Home;

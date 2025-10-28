// import * as React from 'react';
// import Card from '@mui/material/Card';
// import CardActions from '@mui/material/CardActions';
// import CardContent from '@mui/material/CardContent';
// import CardMedia from '@mui/material/CardMedia';
// import Button from '@mui/material/Button';
// import Typography from '@mui/material/Typography';
// import image from '../assets/chef1.jpg';
// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function MediaCard() {
// const [data, setData] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/posts")
//       .then((res) => {
//         setData(res.data.slice(0, 4));
//         console.log(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching data", err);
//       });
//   }, []);

  

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexWrap: "wrap",
//         gap: "20px",
//         justifyContent: "center",
//         padding: "20px",
//       }}
//     >
//       {data.map((info) => (
//     <Card sx={{ maxWidth: 345 }}>
//       <CardMedia
//         sx={{ height: 140 }}
//         image={image}
//         title="green iguana"
//       />
//       <CardContent>
//         <Typography gutterBottom variant="h5" component="div">
//           {info.title}
//         </Typography>
//         <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//           {info.body}
//         </Typography>
//       </CardContent>
//       <CardActions>
//         <Button size="small">Share</Button>
//         <Button size="small">{info.id}</Button>
//       </CardActions>
//     </Card>
//     ))}
//     </div>
//   );
// }

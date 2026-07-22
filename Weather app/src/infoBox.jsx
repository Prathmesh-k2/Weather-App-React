import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function InfoBox({info}){
    const hot_url="https://thumbs.dreamstime.com/b/bright-sunshine-sun-flares-clouds-clear-blue-sky-background-hot-summer-concept-73902760.jpg?w=768";
    const  cold_ulr="https://www.mistay.in/travel-blog/content/images/2020/06/cover-9.jpg"
    const Rain_url="https://media.assettype.com/gulfnews%2F2025-08-27%2Fejsxf1x1%2Fgulfnewsimport20240305Rain-in-Dubai18e0df1d46alarge.avif?w=640&auto=format%2Ccompress&fit=max";

 
    return <div className="InfoBox">
      <br />
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            info.humidity > 80
             ? Rain_url
             :info.temp > 15 
             ? hot_url
             :cold_ulr 

        }
        title="weather Image"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <p>Temperature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
          <p>Min Temp = {info.minTemp}</p>
          <p>Min Temp = {info.maxTemp}</p>
        </Typography>
      </CardContent>
     
    </Card>
    </div>
}
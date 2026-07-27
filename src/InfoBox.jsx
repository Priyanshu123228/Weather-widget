import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {
    const IMG_URL="https://i0.wp.com/www.ecomena.org/wp-content/uploads/2015/04/Sandstorm_MiddleEast.jpg"
  
    return (
        <div className="InfoBox">
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={IMG_URL}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>Temperature={info.temp}&deg;C</p>
                        <p>Humidity={info.humidity}</p>
                        <p>Minimum Temperature={info.tempMin}&deg;C</p>
                        <p>Maximum Temperature={info.tempMax}&deg;C</p>
                        <p>The weather can be described as <i>{info.weather}</i> feels like {info.feelslike}&deg;C</p>
                    </Typography>
                </CardContent>
                
            </Card>
            </div>
        </div>
    )
}
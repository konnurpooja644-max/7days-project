import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';

function Corousel() {
  return (
    
        <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ height: "60vh", objectFit: "cover" ,marginTop:"10px"}}
          src="https://i.ytimg.com/vi/EugszBtklwA/maxresdefault.jpg"
          alt="First slide"
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ height: "60vh", objectFit: "cover",marginTop:"10px" }}
          src="https://jiotvimages.cdn.jio.com/imagespublic/27/53/b6e8c1bd81d652998f4038973148ad68_1735317212580_l_medium.jpg"
          alt="Second slide"
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ height: "60vh", objectFit: "cover",marginTop:"10px" }}
          src="https://images.ottplay.com/photo/movie/777_Charlie_2022_movie_photo_1_818.jpeg"
          alt="Third slide"
        />
      </Carousel.Item>
    </Carousel>

    
  );
}

export default Corousel;
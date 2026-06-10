import React from "react";
import "../styles/aboutUs.css";

const AboutUsComp = () => {
  return (
    <div className="about-container">
<div className="main-part">
  <h1>What Is Panto Furniture?</h1>
  <h3>We are a modern furniture brand committed to creating stylish,<br />  comfortable,and durable furniture for every home. Our designs are inspired<br />  by simplicity, elegance, and functionality, ensuring that<br />  every piece adds value to your living space.<br />  We focus on high-quality materials and skilled craftsmanship to deliver<br /> long-lasting products that meet the needs of today’s lifestyle.<br />  Whether it’s your home or office, we aim to provide furniture<br /> that enhances beauty, comfort, and practicality. Customer satisfaction is our top priority,<br /> and we strive to offer the best service at affordable prices.</h3><br />
</div>
<div className="aladdin">
  <h1>We buy furniture from these companies.</h1>

  <div className="boxes">
  <div className="box">
    <a href="https://www.ikea.com" target="_blank">IKEA</a>
  </div>

  <div className="box">
    <a href="https://www.wayfair.com" target="_blank">Wayfair</a>
  </div>

  <div className="box">
    <a href="https://www.ashleyfurniture.com" target="_blank">Ashley</a>
  </div>

  <div className="box">
    <a href="https://www.homedepot.com/b/Furniture/N-5yc1vZc7pc" target="_blank">
      Home Depot
    </a>
  </div>
</div>
</div>

    <div className="about-box">
      <h1>"About Our Product's"</h1>

      <div className="about-img-grid">

        <div className="img-item">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYOFadJlfe5-ZtT73rPNuCHtAv8cE1Bu1jOA&s" alt="Chair" />
          <h3>Chair</h3>
          <h4>
            A chair is a piece of furniture used for sitting. It usually has a seat, legs, and a backrest.
          </h4>
        </div>

        <div className="img-item">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDcFdC9YWU9gEEB9E-nJioGN2VAVqmpF33vQ&s" alt="Sofa" />
          <h3>Sofa</h3>
          <h4>
            A sofa is soft seating furniture used by two or more people in living rooms.
          </h4>
        </div>

        <div className="img-item">
          <img src="https://t3.ftcdn.net/jpg/01/45/96/30/360_F_145963096_sciZ59nh2ooQNYxhhQyLTeWZx3GO504n.jpg" alt="Bed" />
          <h3>Bed</h3>
          <h4>
            A bed is used for sleeping and resting with a mattress and frame.
          </h4>
        </div>

        <div className="img-item">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRnrZO6aC6EQidF9-6eCyvTRtlt7B8G-cBEQ&s" alt="Lamp" />
          <h3>Lamp</h3>
          <h4>
            A lamp is a lighting device used to brighten rooms in the dark.
          </h4>
        </div>

      </div>
  

<h1>Chair</h1>
<div className="about-chair">
  <p>A chair is a common piece of furniture designed for one person to sit on.<br />  It usually has four legs, a seat, a backrest, and sometimes armrests for extra comfort.<br />  Chairs are made from different materials such as wood, metal,<br />  or plastic, depending on their use and design.<br /> they are used in homes, schools, offices, and public places.<br />  A good chair provides comfort and support, helping a<br />  person sit properly while working, eating,<br />  or relaxing.</p>
</div>
<h1>Sofa</h1>
<div className="about-sofa">
  <p>A sofa is a comfortable piece of furniture <br />designed for seating two or more people.<br /> It is usually placed in living rooms for relaxing,<br /> watching TV, or spending time with family <br />and guests. Sofas are made with soft cushions <br />and covered in fabric, leather, or other <br />materials for comfort and style.</p>
</div>
<h1>Lamps</h1>
<div className="about-lamp">
<p>A lamp is a device used to provide light,<br /> usually in homes, offices, or outdoor spaces. <br />It works with electricity or batteries<br /> and helps people see clearly in the dark.<br /> Lamps come in different shapes and designs and are also used for <br />decoration and creating a cozy atmosphere.</p>
</div>

<h1>Bed</h1>
<div className="about-bed">
  <p>A bed is a piece of furniture used for<br /> sleeping and resting. It usually has a mattress<br /> and a frame, providing comfort and support for <br />a good sleep. Beds are found in bedrooms and come in<br /> different sizes and designs.</p>
</div>
</div>
</div>
    
  );
};

export default AboutUsComp;
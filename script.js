//your JS code here. If required.
.star {
  position: relative;
  display: block;
  color: yellow;
  width: 0;
  height: 0;
  border-right: 50px solid transparent;
  border-bottom: 35px solid yellow;
  border-left: 50px solid transparent;
  transform: rotate(35deg);
}

.star:before {
  content: "";
  position: absolute;
  top: -22px;
  left: -32px;
  width: 0;
  height: 0;
  border-right: 15px solid transparent;
  border-bottom: 40px solid yellow;
  border-left: 15px solid transparent;
  transform: rotate(-35deg);
}

.star:after {
  content: "";
  position: absolute;
  top: 3px;
  left: -52px;
  width: 0;
  height: 0;
  border-right: 50px solid transparent;
  border-bottom: 35px solid yellow;
  border-left: 50px solid transparent;
  transform: rotate(-70deg);
}

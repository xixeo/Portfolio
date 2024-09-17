<template>
  <div class="homeView d-flex pa-4">
    <!-- <div class="teduri d-flex justify-space-between w-100"> -->
    <div class="teduri d-flex flex-column w-100">
      <div class="content">
        <div class="content__container">          
          <ul class="content__container__list">
            <li class="content__container__list__item">FRONTEND !</li>
            <li class="content__container__list__item">BACKEND !</li>
            <li class="content__container__list__item">PUBLISHING !</li>
            <li class="content__container__list__item">DESIGN ?</li>
          </ul>
        </div>
      </div>
      <div class="text-right">
        <div class="menuText work">WORK <span>S</span></div>
        <div class="menuText about"><span>A</span>BOUT</div>
        <div class="menuText contact">CONTACT</div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {}
</script>

<style lang="scss" scoped>
.homeView {
  background-color: #f0f0f0;

  .teduri {
    border: 1px solid #000;
    border-radius: 16px;
    height: 100%;
    padding: 40px;
  }
  .menuText {
    color: #000;
    font-size: 7rem;

    &.work {
      span {
        position: relative;
        margin-left: 8rem;

        &:after {
          content: '';
          width: 7.5rem;
          height: 5px;
          background-color: #000;
          position: absolute;
          left: -50%;
          top: 50%;
          transform: translate(-85%, -50%);
        }
      }
    }

    &.about {
      span {
        position: relative;
        margin-right: 12rem;
        &:after {
          content: '';
          width: 7.5rem;
          height: 5px;
          background-color: #000;
          position: absolute;
          right: -50%;
          top: 50%;
          transform: translate(100%, -50%);
        }
      }
    }

    &.contact {
      letter-spacing: 0.6rem;
    }
  }

  
  .content {   
    padding-top: 50px;
    height: 400px;
    overflow:hidden;
    font-size: 10rem;
    line-height: 160px;
    color: #000;
    
    &__container {
      font-weight: 600;
      overflow: hidden;
      height: 150px;
      padding: 0 40px;
  
      &__text {
        display: inline;
        float: left;
        margin: 0;
      }
  
      &__list {
        margin-top: 0;
        text-align: left;
        list-style: none;
        
        animation-name: change;
        animation-duration: 10s;
        animation-iteration-count: infinite;
        animation-name: change;
        animation-duration: 10s;
        animation-iteration-count: infinite;
  
        &__item {
          line-height: 140px;
          margin:0;
        }
      }
    }
  }
  @-webkit-keyframes opacity {
    0%, 100% {opacity:0;}
    50% {opacity:1;}
  }
  
  @-webkit-keyframes change {
    0%, 12.66%, 100% {transform:translate3d(0,0,0);}
    16.66%, 29.32% {transform:translate3d(0,-25%,0);}
    33.32%,45.98% {transform:translate3d(0,-50%,0);}
    49.98%,62.64% {transform:translate3d(0,-75%,0);}
    66.64%,79.3% {transform:translate3d(0,-50%,0);}
    83.3%,95.96% {transform:translate3d(0,-25%,0);}
  }
  
  @-o-keyframes opacity {
    0%, 100% {opacity:0;}
    50% {opacity:1;}
  }
  
  @-o-keyframes change {
    0%, 12.66%, 100% {transform:translate3d(0,0,0);}
    16.66%, 29.32% {transform:translate3d(0,-25%,0);}
    33.32%,45.98% {transform:translate3d(0,-50%,0);}
    49.98%,62.64% {transform:translate3d(0,-75%,0);}
    66.64%,79.3% {transform:translate3d(0,-50%,0);}
    83.3%,95.96% {transform:translate3d(0,-25%,0);}
  }
  
  @-moz-keyframes opacity {
    0%, 100% {opacity:0;}
    50% {opacity:1;}
  }
  
  @-moz-keyframes change {
    0%, 12.66%, 100% {transform:translate3d(0,0,0);}
    16.66%, 29.32% {transform:translate3d(0,-25%,0);}
    33.32%,45.98% {transform:translate3d(0,-50%,0);}
    49.98%,62.64% {transform:translate3d(0,-75%,0);}
    66.64%,79.3% {transform:translate3d(0,-50%,0);}
    83.3%,95.96% {transform:translate3d(0,-25%,0);}
  }
  
  @keyframes opacity {
    0%, 100% {opacity:0;}
    50% {opacity:1;}
  }
  
  @keyframes change {
    0%, 12.66%, 100% {transform:translate3d(0,0,0);}
    16.66%, 29.32% {transform:translate3d(0,-25%,0);}
    33.32%,45.98% {transform:translate3d(0,-50%,0);}
    49.98%,62.64% {transform:translate3d(0,-75%,0);}
    66.64%,79.3% {transform:translate3d(0,-50%,0);}
    83.3%,95.96% {transform:translate3d(0,-25%,0);}
  }
}
</style>

import React, { use, useEffect, useState } from 'react';
import { StyleSheet, Text, View, Dimensions, TouchableWithoutFeedback, Image} from 'react-native';
import Bird from './src/components/Bird';
import Obstacle from './src/components/Obstacle';



export default function App() {
  const screenWidth = Dimensions.get("screen").width
  const screenHeight = Dimensions.get("screen").height
  const birdLeft = screenWidth / 2
  const [birdBottom, setBirdBottom]= useState(screenHeight / 2)
  const [obstaclesLeft, setObstaclesLeft]= useState(screenWidth)
  const [obstaclesLeftTwo, setObstaclesLeftTwo]= useState(screenWidth + screenWidth/2 + 30)
  const [obstaclesNegHeight, setObstaclesNegHeight]= useState(0)
  const [obstaclesNegHeightTwo, setObstaclesNegHeightTwo]= useState(0)
  const [isGameOver, setIsGameOver]= useState(false)
  const [score, setScore]= useState(0)
  const gravity = 3
  let obstacleWidth = 60
  let obstacleHeight = 300
  let gap = 200
  let gameTimerId
  let obstaclesTimerId


  useEffect(()=>{
    if(birdBottom>0){
        gameTimerId=setInterval(()=>{
            setBirdBottom(birdBottom=>birdBottom -3)
        },30)

        return()=>{
            clearInterval(gameTimerId)
        }
    }
  },[birdBottom])


  useEffect(()=>{
    if(obstaclesLeft>-60){
        obstaclesTimerId=setInterval(()=>{
            setObstaclesLeft(obstaclesLeft=>obstaclesLeft -5)

        },30)
        return()=>{
            clearInterval(obstaclesTimerId)
        }

    }else{
        setScore(score + 1)
        setObstaclesLeft(screenWidth)
        setObstaclesNegHeight(-Math.random() *100)
    }
  }, [obstaclesLeft])
}

const jump = ()=>{
    if(!isGameOver)
}

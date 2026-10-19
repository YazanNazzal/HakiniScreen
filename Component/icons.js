import React from "react";
import { Text, StyleSheet ,View ,Button,TouchableOpacity,Image} from "react-native";

const icons =(props)=> {
    return (

<View>
    <Image source={props.imageSource}/>
    <Text>{props.title}</Text>
    </View>
    );
    
    

};
const styles=StyleSheet.create
export default  icons;





import React,{useState,useEffect} from 'react';
import { FlatList, StatusBar, Text, Image, StyleSheet, TextInput, View} from 'react-native';
//Add originalData - Ex1C
let originalData = []

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 18,
        flex: 1,
        textAlign: 'left',
        fontWeight: '600',
    },
    cardStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
        marginHorizontal: 10,
        borderWidth: 2,
        borderRadius: 8,
        padding: 10,
    },
    cardImage: {
        width: 200,
        height: 300,
        borderRadius: 10,
    },
})

const App = () => {
  const [myData, setMyData] = useState([]);

    //Add useEffect() - Ex1B
    useEffect(() => {
      //Add fetch() - Ex1A
      const myurl = "https://onlinecardappwebservice-1-5enq.onrender.com/allcards"
      fetch(myurl)
      .then((response)=>{
        return response.json();
      })
      .then((myJson)=>{
        setMyData(myJson);
        originalData = myJson;
      })
    }, []);

    //Add FilterData - Ex1Cii
    const FilterData = (text) => {
        if (text!='') {
            let myFilteredData = originalData.filter((item)=> item.card_name.toLowerCase().includes(text.toLowerCase()));
            setMyData(myFilteredData);
        } else {
            setMyData(originalData);
        }
    }

  const renderItem = ({item, index}) => {
    return (
        <View style={styles.cardStyle}>
            <Text style={styles.textStyle}>{item.card_name}</Text>
            <Image style={styles.cardImage} source={{uri: item.card_pic}}/>
        </View>
    );
  };

  return (
      <View>
        <StatusBar/>
        <Text>Search:</Text>
        <TextInput style={{borderWidth:1}} onChangeText={(text)=>{FilterData(text)}}/>
        <FlatList data={myData} renderItem={renderItem} />
      </View>
  );
}

export default App;

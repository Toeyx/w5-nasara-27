import { useState, useEffect } from 'react'
import {View , Text , FlatList, TouchableOpacity, StyleSheet} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Food = {
    foodName : string,
    foodPrice : string
}

export default function Home(){

    const [allfood, setAllFood] = useState<Food[]>([])

    useEffect(()=>{
        loadFood()
    },[allfood])

    async function  loadFood(){
        const data = await AsyncStorage.getItem("food")
        if(data != null)
            setAllFood(JSON.parse(data)
        )
    }

    async function removeFood(index : number) {
        const newFood = allfood.filter((_, i) => i != index)
        setAllFood(newFood)
        await AsyncStorage.setItem("Food", JSON.stringify(newFood))
    }
    return (
        <View style={homeStyle.container}>
            <Text style={homeStyle.title}> รายการข้าว🍚</Text>

           {/* x = [1,2,3,4] x[2] */}
            
            <FlatList
                data={allfood}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({item , index}) => (
                    <View style={homeStyle.card}>
                        <Text style={homeStyle.foodName}>ชื่อ  : {item.foodName.toString()}</Text>
                        <Text style={homeStyle.foodPrice}>ราคา  : {item.foodPrice.toString()}</Text>
                        <TouchableOpacity style={homeStyle.deleteButton} onPress={() => removeFood(index)}>
                            <Text style={homeStyle.deleteText}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}

                
            />
        </View>
    )
}

const homeStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFF8C", // เหลือง
        padding: 20,
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#6B3E26", // น้ำตาล
        textAlign: "center",
        marginBottom: 15,
    },

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#F2C9AC",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
    },

    foodName: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#6B3E26",
        marginBottom: 4,
    },

    foodPrice: {
        fontSize: 16,
        color: "#A47148",
        marginBottom: 10,
    },

    deleteButton: {
        alignSelf: "flex-end",
        backgroundColor: "#FFE5E5",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
    },

    deleteText: {
        color: "#D9534F",
        fontWeight: "bold",
    },
});

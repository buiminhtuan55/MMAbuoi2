import React from 'react'
import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { ScrollView, TextInput } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'


const dataItem = [
    { key: 'a', index: 1 },
    { key: 'b', index: 2 },
]

const buoi2 = () => {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>buoi2</Text>
            <TextInput
                onChangeText={(text) => console.log(text)}
                keyboardType='default'
                placeholder="Enter your name"
                style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}
            />

            <TouchableOpacity
                style={{
                    alignItems: 'center',
                    backgroundColor: '#DDDDDD',
                    padding: 10,

                }}
                onPress={() => alert('Bạn đã Nhấn tôi')}> <Text>Nhấn tôi</Text> </TouchableOpacity>

            <Pressable
                style={{
                    alignItems: 'center',
                    backgroundColor: '#703232',
                    padding: 10,

                }}
                onPress={() => alert('Bạn đã Nhấn tôi')}> <Text>Nhấn tôi</Text> </Pressable>

            <ScrollView>
                <Text style={{ fontSize: 20 }}> ScrollView</Text>
            </ScrollView>

            <FlatList
                data={dataItem}

                renderItem={({ item }) => <Text style={{ fontSize: 20 }}> {item.key}</Text>}
                keyExtractor={(item) => item.index.toString()}
            />

        </SafeAreaView >
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1, // chiếm toàn bộ màn hình
        backgroundColor: 'white',
        paddingVertical: 20, // padding trên dưới 
        paddingHorizontal: 20, // padding trái phải 
    },

    title: {
        color: 'red',
        fontSize: 20,
    }
})

export default buoi2

//SafeAreaView: dùng để hiển thị nd bên trong khu vực an toàn của thiết bị
//onPress thay cho onClick
//KeyboardType: dùng để xác định loại bàn phím hiển thị khi người dùng tương tác với client

//TouchableOpacity: dùng để tạo các nút bấm có hiệu ứng mờ dần khi người dùng chạm vào
//ScrollView: dùng để tạo vùng cuộn khi nội dung dài
//FlatList: = map để hiển thị dữ liệu ra màn hình
//({item}) => : là destructing object
//destructing object 
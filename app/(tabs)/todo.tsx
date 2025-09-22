import React, { useState } from 'react'
import { FlatList, Keyboard, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import { TextInput } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'

const todo = () => {
    const [todo, setTodo] = useState([]);
    const [text, setText] = useState('');
    const [editingIndex, setEditingIndex] = useState(-1); // -1 nghĩa là không có item nào đang được edit
    const { width, height } = useWindowDimensions();

    const renderItem = ({ item, index }: any) => (
        <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item}</Text>
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: 'blue' }]}
                    onPress={() => editTodo(index)}
                >
                    <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: 'red' }]}
                    onPress={() => deleteTodo(index)}
                >
                    <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    )

    const addToDo = () => {
        const t = text.trim();
        if (!t) return;

        if (editingIndex >= 0) {
            // Đang ở chế độ edit - cập nhật todo
            const updatedTodos = [...todo];
            updatedTodos[editingIndex] = t;
            setTodo(updatedTodos);
            setEditingIndex(-1); // Thoát chế độ edit
        } else {
            // Thêm todo mới
            setTodo([...todo, t]);
        }

        setText('');
        Keyboard.dismiss();
    }

    const editTodo = (index: number) => {
        setText(todo[index]); // Đưa text của todo vào TextInput
        setEditingIndex(index); // Đánh dấu đang edit todo này
    }

    const deleteTodo = (index: number) => {
        const updatedTodos = todo.filter((_, i) => i !== index);
        setTodo(updatedTodos);

        // Nếu đang edit todo này thì hủy chế độ edit
        if (editingIndex === index) {
            setEditingIndex(-1);
            setText('');
        }
    }

    const cancelEdit = () => {
        setEditingIndex(-1);
        setText('');
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    value={text}
                    onChangeText={(text) => setText(text)}
                    placeholder={editingIndex >= 0 ? 'Sua cong viec' : 'Nhap cong viec'}
                />

                <TouchableOpacity
                    style={styles.addBtnAdd}
                    onPress={addToDo}
                >
                    <Text style={styles.buttonText}>
                        {editingIndex >= 0 ? 'Save' : 'Add'}
                    </Text>
                </TouchableOpacity>

                {editingIndex >= 0 && (
                    <TouchableOpacity
                        style={[styles.addBtn, { backgroundColor: 'gray' }]}
                        onPress={cancelEdit}
                    >
                        <Text style={styles.buttonText}>Cancel</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={styles.addBtn}
                    onPress={() => setTodo([])}
                >
                    <Text style={styles.buttonText}>Delete All</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={todo}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },

    inputRow: {
        flexDirection: 'row',
        padding: 20,
        flexWrap: 'wrap'
    },

    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 8,
        backgroundColor: 'white',
        minWidth: 150
    },

    addBtn: {
        marginLeft: 10,
        backgroundColor: 'red',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
        justifyContent: 'center'
    },

    addBtnAdd: {
        marginLeft: 10,
        backgroundColor: 'orange',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
        justifyContent: 'center'
    },

    todoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        marginHorizontal: 20,
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
    },

    todoText: {
        flex: 1,
        fontSize: 16,
        color: '#333'
    },

    buttonContainer: {
        flexDirection: 'row',
        gap: 8
    },

    actionBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4
    },

    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12
    }
})

export default todo
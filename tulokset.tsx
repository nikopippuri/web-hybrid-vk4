import { Text, View, FlatList, Pressable } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './styles';

interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

export default function Tulokset() {
    const [todos, setTodos] = useState<Todo[]>([]);

    const loadTodos = async () => {
        try {
            const storedTodos = await AsyncStorage.getItem("todos");
            if (storedTodos) {
                const todos = JSON.parse(storedTodos);
                // Ensure all todos have completed property, default to false
                const todosWithCompleted = todos.map((todo: Todo) => ({
                    ...todo,
                    completed: todo.completed !== undefined ? todo.completed : false
                }));
                setTodos(todosWithCompleted);
            }
        } catch (error) {
            console.error("Error loading todos:", error);
        }
    };
    const handleClick = (item: Todo) => {
        console.log(item);
        //"completed": false, "id": "1763809224372", "text": "Imurointi"
        item.completed = !item.completed;
        setTodos(todos.map((todo) => todo.id === item.id ? item : todo));
        AsyncStorage.setItem("todos", JSON.stringify(todos));
        loadTodos();
        console.log(item);
        
    };

    useEffect(() => {
        loadTodos();
        
        // Refresh todos every second to show new additions
        const interval = setInterval(loadTodos, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <View style={styles.resultContainer}>
            <Text style={styles.resultHeader}>Results: </Text>
          
                <FlatList
                    data={todos}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.todoItem}>
                            <Pressable 
                                onPress={() => handleClick(item)}
                                style={{ padding: 10, minHeight: 44 }}
                            > 
                                <Text style={item.completed ? { textDecorationLine: 'line-through' } : {}}>
                                    {item.text}
                                </Text>
                            </Pressable>
                        </View>
                    )}
                />
            
        </View>
    )
}
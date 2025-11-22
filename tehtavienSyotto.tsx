import { Button, TextInput, View } from "react-native";
import { styles } from "./styles";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

export default function TehtavienSyotto() {
    const [task, setTask] = useState<string>("");

    const saveTask = async (): Promise<void> => {
        if (task.trim() === "") return;
        
        try {
            const existingTasks = await AsyncStorage.getItem("todos");
            const tasks: Todo[] = existingTasks ? JSON.parse(existingTasks) : [];
            tasks.push({ id: Date.now().toString(), text: task.trim(), completed: false });
            await AsyncStorage.setItem("todos", JSON.stringify(tasks));
            setTask("");
        } catch (error: unknown) {
            console.error("Error saving task:", error);
        }
    };

    return (
            <View style={styles.inputContainer}>
            <TextInput 
                placeholder="Syötä tehtävä" 
                style={styles.input}
                value={task}
                onChangeText={setTask}
            />
            <Button title="SAVE" onPress={saveTask} />
</View>
          
    )
}
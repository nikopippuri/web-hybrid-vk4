import { Button, TextInput, View } from "react-native";
import { styles } from "./styles";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TehtavienSyotto() {
    const [task, setTask] = useState("");

    const saveTask = async () => {
        if (task.trim() === "") return;
        
        try {
            const existingTasks = await AsyncStorage.getItem("todos");
            const tasks = existingTasks ? JSON.parse(existingTasks) : [];
            tasks.push({ id: Date.now().toString(), text: task.trim(), completed: false });
            await AsyncStorage.setItem("todos", JSON.stringify(tasks));
            setTask("");
        } catch (error) {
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
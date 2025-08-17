import { insertNote } from "@/db/notesDb";
import { scheduleNotification } from "@/utils/notifications";
import { useNavigation } from "expo-router";
import { useContext, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  TextInput,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function AddNoteScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [reminderDate, setReminderDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const navigation = useNavigation();
   const {language}=useContext(LanguageContext)
         const t = translations[language]; 

  const saveNote = async () => {
    if (!title.trim()) {
      Alert.alert("Xəta", "Başlıq boş ola bilməz");
      return;
    }
    const newNote = await insertNote(title, content, reminderDate?.toISOString());
    if (reminderDate) {
      await scheduleNotification(title, reminderDate);
    }
    navigation.goBack();
  };

  const openDatePicker = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: reminderDate || new Date(),
        mode: "date",
        is24Hour: true,
        onChange: (_, selectedDate) => {
          if (selectedDate) {
            DateTimePickerAndroid.open({
              value: selectedDate,
              mode: "time",
              is24Hour: true,
              onChange: (_, selectedTime) => {
                if (selectedTime) {
                  const finalDate = new Date(
                    selectedDate.getFullYear(),
                    selectedDate.getMonth(),
                    selectedDate.getDate(),
                    selectedTime.getHours(),
                    selectedTime.getMinutes()
                  );
                  setReminderDate(finalDate);
                }
              },
            });
          }
        },
      });
    } else {
      setShowDatePicker(true);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder={t.title}
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        placeholderTextColor="#A188C7"
      />
      <TextInput
        placeholder={t.content}
        value={content}
        onChangeText={setContent}
        style={[styles.input, { height: 100 }]}
        placeholderTextColor="#A188C7"
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={openDatePicker}>
        <Text style={styles.buttonText}>{t.selectDate}</Text>
      </TouchableOpacity>

      {showDatePicker && Platform.OS === "ios" && (
        <DateTimePicker
          value={reminderDate || new Date()}
          mode="datetime"
          display="default"
          onChange={(_, selectedDate) => {
            if (selectedDate) setReminderDate(selectedDate);
            setShowDatePicker(false);
          }}
        />
      )}

      <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={saveNote}>
        <Text style={styles.buttonText}>{t.saveNote}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F7FC",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D6C9EB",
    marginBottom: 15,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: "white",
    color: "#4A3C72",
  },
  button: {
    backgroundColor: "#A78BFA", 
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: "#8B5CF6", 
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});


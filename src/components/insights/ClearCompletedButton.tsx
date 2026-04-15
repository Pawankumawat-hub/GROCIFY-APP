import { useGroceryStore } from "@/src/store/grocery-store";
import { Alert, Pressable, Text } from "react-native";

export default function ClearCompletedButton() {
  const { clearPurchased } = useGroceryStore();

  const handleClear = () => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete all completed items?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: () => {
            clearPurchased();
          },
        },
      ]
    );
  };

  return (
    <Pressable
      className="rounded-2xl bg-primary py-3"
      onPress={handleClear}
    >
      <Text className="text-center text-base font-semibold text-primary-foreground">
        Clear completed items
      </Text>
    </Pressable>
  );
}
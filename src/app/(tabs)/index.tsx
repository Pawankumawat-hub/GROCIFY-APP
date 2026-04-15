import CompletedItems from "@/src/components/list/CompletedItems";
import ListHeroCard from "@/src/components/list/ListHeroCard";
import PendingItemCard from "@/src/components/list/PendingitemCard";
import TabScreenBackground from "@/src/components/TabScreenBackground";
import { useGroceryStore } from "@/src/store/grocery-store";
import { FlatList, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function ListScreen() {
  const { items } = useGroceryStore();

  const pendingItems = items.filter((item) => !item.purchased);

  return (
      
   <FlatList
   showsVerticalScrollIndicator={false} 
   className="flex-1 bg-background "
   data={pendingItems}
   keyExtractor={(item) => item.id}
   renderItem={({ item }) => <PendingItemCard item={item} />}
   contentContainerStyle={{ padding: 20, gap: 14,paddingTop:50 }}
   contentInsetAdjustmentBehavior="automatic"
   ListHeaderComponent={
     <View style={{ gap: 14, paddingTop: 20 }}>
       <TabScreenBackground />
          <ListHeroCard />
          <View className="flex-row items-center justify-between px-1">
            <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
              Shopping items
            </Text>
            <Text className="text-sm text-muted-foreground">{pendingItems.length} active</Text>
          </View>
        </View>
      }
      ListFooterComponent={<CompletedItems />}
    />
      
  );

  
}
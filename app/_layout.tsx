import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; // เลือกใช้ชุดไอคอน Ionicons

export default function Layout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#4462F2", // สีไอคอนตอนเลือก
                tabBarInactiveTintColor: "#BFBFBF",   // สีไอคอนตอนไม่ได้เลือก
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 8,
                },
            }}
        >
            <Tabs.Screen
                name="index" // ไฟล์ index.tsx (หน้า Home)
                options={{
                    title: "รายการข้าว",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" size={size} color={color} />
                    ),
                }}
            />
            
            <Tabs.Screen
                name="add" // ไฟล์ add.tsx (หน้าเพิ่มข้าว)
                options={{
                    title: "เพิ่มเมนูข้าว",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="add-circle" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
import Octicons from "@expo/vector-icons/Octicons";
import { BlurView } from "expo-blur";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { icon: "home", path: "/home" },
    { icon: "comment", path: "/chat" },
    { icon: "heart", path: "/favorites" },
    { icon: "person", path: "/profile" },
  ];

  return (
    <View style={styles.container}>
      <BlurView intensity={100} tint="light" style={styles.blurContainer}>
        <View style={styles.navWrapper}>
          {navItems.map((item, index) => {
            const isActive =
              pathname === item.path ||
              (item.path === "/home" && pathname === "/");
            
            // Logic for active filled icons in Octicons
            let iconName = item.icon;
            if (isActive) {
              iconName = `${item.icon}-fill`;
            }

            return (
              <TouchableOpacity
                key={index}
                onPress={() =>
                  item.path !== pathname && router.push(item.path as any)
                }
                style={styles.navItem}
                activeOpacity={0.7}
              >
                {isActive && item.icon === "comment" ? (
                  <Image 
                    source={require("../assets/images/comment-filled.png")}
                    style={{ width: 24, height: 24 }}
                    resizeMode="contain"
                  />
                ) : (
                  <Octicons
                    name={iconName as any}
                    size={24}
                    color={isActive ? "black" : "#666"}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 100,
  },
  blurContainer: {
    width: width * 0.75,
    height: 70,
    borderRadius: 35,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  navWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 10,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  navItem: {
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

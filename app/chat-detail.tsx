import { Feather, Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  activeChatMessages,
  appendChatMessages,
  chatFlows,
  ChatMessage,
} from "../data/chat";

const { width } = Dimensions.get("window");

const Dot = ({ delay }: { delay: number }) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-6, { duration: 400 }),
          withTiming(0, { duration: 400 }),
        ),
        -1,
        true,
      ),
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className="w-1.5 h-1.5 bg-gray-400 rounded-full mx-0.5"
    />
  );
};

const TypingIndicator = () => (
  <Animated.View entering={FadeIn} className="flex-row justify-start mb-6">
    <View className="bg-white border border-gray-100 rounded-r-[24px] rounded-tl-[24px] rounded-bl-[4px] p-4 shadow-md shadow-black flex-row items-center justify-center min-w-[60px]">
      <Dot delay={0} />
      <Dot delay={150} />
      <Dot delay={300} />
    </View>
  </Animated.View>
);

export default function ChatDetailScreen() {
  const router = useRouter();
  const { flowId } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const handleBack = () => {
    router.back();
  };

  const currentFlow = chatFlows[flowId as string] || chatFlows["track-order"];

  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom when messages or typing state changes
  useEffect(() => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 10);
  }, [visibleMessages, isTyping]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 10);
    });
    return () => showSubscription.remove();
  }, []);

  useEffect(() => {
    const showNewMessages = async () => {
      if (!flowId && activeChatMessages.length > 0) {
        setVisibleMessages([...activeChatMessages]);
        return;
      }

      const newMessagesToAnimate = currentFlow.messages.filter(
        (msg) => !activeChatMessages.some((active) => active.id === msg.id),
      );

      setVisibleMessages([...activeChatMessages]);

      if (newMessagesToAnimate.length === 0) return;

      for (const msg of newMessagesToAnimate) {
        if (msg.isUser) {
          appendChatMessages([msg]);
          setVisibleMessages([...activeChatMessages]);
          await new Promise((resolve) => setTimeout(resolve, 300));
        } else {
          setIsTyping(true);
          await new Promise((resolve) => setTimeout(resolve, 3500));
          setIsTyping(false);
          appendChatMessages([msg]);
          setVisibleMessages([...activeChatMessages]);
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }
    };

    showNewMessages();
  }, [flowId]);

  const MessageBubble = ({
    text,
    isUser,
    time,
    label,
  }: {
    text: string;
    isUser: boolean;
    time: string;
    label?: string;
  }) => {
    const renderText = (content: string) => {
      return content.split(/(\s+)/).map((part, index) => {
        const isUrl = /^(https?:\/\/|www\.)[^\s]+$/i.test(part);
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          part.replace(/[.,!?;:]+$/, ""),
        );

        if (isUrl || isEmail) {
          return (
            <Text
              key={index}
              className={`underline ${isUser ? "text-white" : "text-black"} font-lexend text-xs`}
            >
              {part}
            </Text>
          );
        }
        return <Text key={index}>{part}</Text>;
      });
    };

    return (
      <Animated.View
        entering={FadeIn.duration(400)}
        className={`flex-row ${isUser ? "justify-end" : "justify-start"} mb-6`}
      >
        <View
          className={`${isUser ? "bg-black rounded-l-[24px] rounded-tr-[24px] rounded-br-[4px]" : "bg-white border border-gray-100 rounded-r-[24px] rounded-tl-[24px] rounded-bl-[4px] shadow-md shadow-black"} p-5 max-w-[80%]`}
        >
          <Text
            className={`${isUser ? "text-white" : "text-black"} font-lexend text-xs leading-5`}
          >
            {renderText(text)}
          </Text>
          <View className="flex-row items-center mt-2">
            {label && (
              <Text className="font-lexend text-[10px] text-gray-300 mr-2">
                {label}
              </Text>
            )}
            <Text
              className={`font-lexend text-[10px] ${isUser ? "text-gray-400" : "text-gray-300"}`}
            >
              {time}
            </Text>
          </View>
        </View>
      </Animated.View>
    );
  };

  const ActionInput = ({
    placeholder,
    onPress,
  }: {
    placeholder: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      className="bg-white border border-gray-100 rounded-2xl py-4 px-5 flex-row items-center justify-between mb-3 shadow-sm shadow-black"
    >
      <Text className="font-lexend text-gray-400 text-xs">{placeholder}</Text>
      <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
    </TouchableOpacity>
  );

  const MessageInput = () => {
    const [inputText, setInputText] = useState("");

    const handleSend = async () => {
      if (inputText.trim() === "") return;

      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        text: inputText,
        isUser: true,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      appendChatMessages([userMsg]);
      setVisibleMessages((prev) => [...prev, userMsg]);
      const sentText = inputText;
      setInputText("");

      setIsTyping(true);
      await new Promise((resolve) => setTimeout(resolve, 3500));
      setIsTyping(false);

      if (sentText.toLowerCase().includes("discount code")) {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: "You can use code 'LOVELLE10' for 10% off your first order!",
          isUser: false,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          label: "Automated",
        };
        appendChatMessages([botMsg]);
        setVisibleMessages((prev) => [...prev, botMsg]);
      } else {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: "Thank you for your message! Our team will get back to you shortly.",
          isUser: false,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          label: "Automated",
        };
        appendChatMessages([botMsg]);
        setVisibleMessages((prev) => [...prev, botMsg]);
      }
    };

    return (
      <View className="bg-white border border-gray-100 rounded-2xl py-3 px-5 flex-row items-center shadow-md shadow-black">
        <TouchableOpacity className="mr-3">
          <Feather name="image" size={22} color="black" />
        </TouchableOpacity>
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder="Write message.."
          className="flex-1 font-lexend text-xs text-black h-10"
          placeholderTextColor="#9ca3af"
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity className="ml-3" onPress={handleSend}>
          <Ionicons name="send" size={22} color="black" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: "white" }}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={{ height: insets.top }} />
        <View className="px-5 pt-5 pb-4 flex-row items-center justify-between">
          <TouchableOpacity
            onPress={handleBack}
            className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-lg shadow-gray-300"
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>

          <Text className="font-lexend-bold text-xl text-black">Lovelle</Text>

          <View className="w-12" />
        </View>

        <ScrollView
          ref={scrollRef}
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 10 }}
        >
          <Text className="font-lexend text-gray-300 text-[11px] text-center mb-8 tracking-widest">
            Today
          </Text>

          {visibleMessages.map((msg) => (
            <MessageBubble
              key={msg.id}
              text={msg.text}
              isUser={msg.isUser}
              time={msg.time}
              label={msg.label}
            />
          ))}

          {isTyping && <TypingIndicator />}
        </ScrollView>

        <View className="px-5 pb-5">
          {flowId &&
            currentFlow.actions.map((action) => (
              <ActionInput
                key={action.id}
                placeholder={action.label}
                onPress={() => {
                  if (action.id === "a1") router.replace("/track-order-form");
                  if (action.id === "a2") handleBack();
                }}
              />
            ))}
          {(!flowId || currentFlow.id !== "track-order") && <MessageInput />}
        </View>
      </KeyboardAvoidingView>
    );
  }

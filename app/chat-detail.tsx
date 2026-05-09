import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, ScrollView, TextInput, Dimensions, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence, 
  withDelay,
  FadeIn
} from "react-native-reanimated";
import { chatFlows, ChatMessage, activeChatMessages, appendChatMessages, resetChatSession } from "../data/chat";

const { width } = Dimensions.get("window");

const Dot = ({ delay }: { delay: number }) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-6, { duration: 400 }),
          withTiming(0, { duration: 400 })
        ),
        -1,
        true
      )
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
  <Animated.View 
    entering={FadeIn}
    className="flex-row justify-start mb-6"
  >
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
  const scrollRef = useRef<ScrollView>(null);

  const handleBack = () => {
    // Dengan penggunaan .replace di alur navigasi, router.back() akan otomatis 
    // kembali ke Menu Utama Chat tanpa mampir ke step perantara.
    router.back();
  };

  // Define currentFlow at top level so it's accessible in JSX
  const currentFlow = chatFlows[flowId as string] || chatFlows["track-order"];
  
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom when messages or typing state changes
  useEffect(() => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [visibleMessages, isTyping]);

  useEffect(() => {
    // Logic for persistent chat:
    // 1. If it's a "fresh" start (e.g., track-order) and history is empty, initialize it.
    // 2. If it's track-result, append its unique messages to the existing history.
    
    const showNewMessages = async () => {
      // 1. Handle Resume Case: If returning to chat without a specific new flow
      if (!flowId && activeChatMessages.length > 0) {
        setVisibleMessages([...activeChatMessages]);
        return;
      }

      // Identify which messages in the current flow are NOT yet in the history
      const newMessagesToAnimate = currentFlow.messages.filter(
        msg => !activeChatMessages.some(active => active.id === msg.id)
      );
      
      // 2. Set the initial visible state to whatever is already in history
      setVisibleMessages([...activeChatMessages]);

      if (newMessagesToAnimate.length === 0) return;

      // 3. Loop through and animate only the new ones
      for (const msg of newMessagesToAnimate) {
        if (msg.isUser) {
          appendChatMessages([msg]);
          setVisibleMessages([...activeChatMessages]); // Update with full history
          await new Promise(resolve => setTimeout(resolve, 300));
        } else {
          setIsTyping(true);
          await new Promise(resolve => setTimeout(resolve, 3500));
          setIsTyping(false);
          appendChatMessages([msg]);
          setVisibleMessages([...activeChatMessages]); // Update with full history
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
    };

    showNewMessages();
  }, [flowId]);

  const MessageBubble = ({ text, isUser, time, label }: { text: string; isUser: boolean; time: string; label?: string }) => {
    const renderText = (content: string) => {
      // Split by whitespace but keep the whitespace
      return content.split(/(\s+)/).map((part, index) => {
        const isUrl = part.startsWith("http://") || part.startsWith("https://");
        // Improved email check: looks for @ and a dot later in the string
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(part.replace(/[.,!?;:]+$/, ""));
        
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
          <Text className={`${isUser ? "text-white" : "text-black"} font-lexend text-xs leading-5`}>
            {renderText(text)}
          </Text>
          <View className="flex-row items-center mt-2">
            {label && <Text className="font-lexend text-[10px] text-gray-300 mr-2">{label}</Text>}
            <Text className={`font-lexend text-[10px] ${isUser ? "text-gray-400" : "text-gray-300"}`}>
              {time}
            </Text>
          </View>
        </View>
      </Animated.View>
    );
  };

  const ActionInput = ({ placeholder, onPress }: { placeholder: string; onPress?: () => void }) => (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.9}
      className="bg-white border border-gray-100 rounded-2xl py-4 px-5 flex-row items-center justify-between mb-3 shadow-sm shadow-black"
    >
      <Text className="font-lexend text-gray-400 text-xs">{placeholder}</Text>
      <Ionicons name="send" size={20} color="black" />
    </TouchableOpacity>
  );

  const MessageInput = () => {
    const [inputText, setInputText] = useState("");

    const handleSend = async () => {
      if (!inputText.trim()) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        text: inputText,
        isUser: true,
        time: "1:10 PM",
      };

      // Append and show user message
      appendChatMessages([userMsg]);
      setVisibleMessages(prev => [...prev, userMsg]);
      const sentText = inputText;
      setInputText("");

      // Mock Bot Logic
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 3500));
      setIsTyping(false);

      if (sentText.toLowerCase().includes("discount code")) {
        const botMsg: ChatMessage = {
          id: `b-${Date.now()}`,
          text: "Discount codes can’t be applied after an order has been placed.\n\nWe recommend applying your code at checkout before completing your purchase 🎁",
          isUser: false,
          time: "1:12 PM",
          label: "Automated",
        };
        appendChatMessages([botMsg]);
        setVisibleMessages(prev => [...prev, botMsg]);
      } else {
        // Default bot response for anything else
        const botMsg: ChatMessage = {
          id: `b-${Date.now()}`,
          text: "Thank you for your message! Our team will get back to you shortly.",
          isUser: false,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          label: "Automated",
        };
        appendChatMessages([botMsg]);
        setVisibleMessages(prev => [...prev, botMsg]);
      }
    };

    return (
      <View 
        className="bg-white border border-gray-100 rounded-2xl py-3 px-5 flex-row items-center shadow-md shadow-black"
      >
        <TouchableOpacity className="mr-3">
          <Feather name="image" size={22} color="black" />
        </TouchableOpacity>
        <TextInput 
          value={inputText}
          onChangeText={setInputText}
          placeholder="Write message.."
          placeholderTextColor="#9CA3AF"
          className="flex-1 font-lexend text-xs text-black h-10"
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity className="ml-3" onPress={handleSend}>
          <Ionicons name="send" size={22} color="black" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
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
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 160 }}
      >
        {/* Date Divider */}
        <Text className="font-lexend text-gray-300 text-[11px] text-center mb-8 tracking-widest">Today</Text>

        {/* Dynamic Conversation */}
        {visibleMessages.map((msg) => (
          <MessageBubble 
            key={msg.id}
            text={msg.text}
            isUser={msg.isUser}
            time={msg.time}
            label={msg.label}
          />
        ))}

        {/* Typing Indicator */}
        {isTyping && <TypingIndicator />}
      </ScrollView>

        {/* Dynamic Action Buttons & Message Input Area */}
        <View className="px-5 pb-10">
          {flowId && currentFlow.actions.map((action) => (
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
    </SafeAreaView>
  );
}

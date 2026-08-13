import { View, Text } from "react-native";
import React from "react";
import { Link, useLocalSearchParams } from "expo-router";

const SubscritionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Subscrition Details: {id}</Text>
      <Link href="/">Back</Link>
    </View>
  );
};

export default SubscritionDetails;

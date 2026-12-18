import { View } from "react-native";

import { useAppContext } from "../contexts/AppContext";

export default function MeuCartao({ children }) {
  const { tema } = useAppContext();

  return (
    <View
      style={{
        backgroundColor: tema.surface,
        borderWidth: 1,
        borderColor: tema.border,
        padding: 20,
        borderRadius: 18,
        marginBottom: 15,
        elevation: 3,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      }}
    >
      {children}
    </View>
  );
}

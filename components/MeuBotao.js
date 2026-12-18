// COMPONENTE: PADRONIZAÇÕES DOS BOTÕES
import { Pressable, Text } from "react-native";

import { useAppContext } from "../contexts/AppContext";

export default function MeuBotao({ titulo, cor, onPress }) {
  const { tema } = useAppContext();

  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: cor,
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: tema.onAccent,
          fontWeight: "bold",
        }}
      >
        {titulo}
      </Text>
    </Pressable>
  );
}

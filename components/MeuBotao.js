// COMPONENTE: PADRONIZAÇÕES DOS BOTÕES
import {
  Pressable,
  Text
} from "react-native";

export default function MeuBotao({
  titulo,
  cor,
  onPress
}) {

  return (

    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: cor,
        minHeight: 48,
        padding: 14,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
      }}
    >

      <Text
        style={{
          color: "#FFFFFF",
          fontWeight: "bold",
          letterSpacing: 0.2,
          textAlign: "center",
        }}
      >
        {titulo}
      </Text>

    </Pressable>

  );

}

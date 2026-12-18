// COMPONENTE CAMPO TEXTO PADRONIZADO
import { View, Text, TextInput } from "react-native";

import { useAppContext } from "../contexts/AppContext";

export default function CampoTexto({ titulo, valor, aoAlterar, placeholder }) {
  const { tema } = useAppContext();

  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 6, color: tema.text }}>
        {titulo}
      </Text>

      <TextInput
        value={valor}
        onChangeText={aoAlterar}
        placeholder={placeholder}
        placeholderTextColor={tema.placeholder}
        style={{
          borderWidth: 1,
          borderColor: tema.border,
          backgroundColor: tema.inputBackground,
          color: tema.text,
          borderRadius: 10,
          padding: 12,
        }}
      />
    </View>
  );
}

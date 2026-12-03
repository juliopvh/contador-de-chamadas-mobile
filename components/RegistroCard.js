// COMPONENTE REGISTRO CARD
import {
  View,
  Text,
  Pressable
} from "react-native";

import { colors } from "../colors";

export default function RegistroCard({
  registro,
  aoEditar,
  aoExcluir,
  tema = colors.light
}) {

  return (

    <View
      style={{
        backgroundColor: tema.surface,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: tema.border,
        elevation: 2,
        shadowColor: "#0F172A",
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
      }}
    >

      <Text style={{ fontWeight: "bold", fontSize: 17, color: tema.text }}>
        {registro.nome}
      </Text>

      <Text style={{ color: tema.subtitle, marginTop: 2 }}>
        Resultado: {registro.contador} / {registro.meta}
      </Text>

      <Text style={{ color: tema.subtitle }}>
        Progresso: {registro.progresso}%
      </Text>

      <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>

        <Pressable
          onPress={aoEditar}
          style={{
            flex: 1,
            backgroundColor: tema.neutro,
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: tema.neutroTexto,
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            Editar
          </Text>
        </Pressable>

        <Pressable
          onPress={aoExcluir}
          style={{
            flex: 1,
            backgroundColor: colors.danger,
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "#FFFFFF", textAlign: "center", fontWeight: "600" }}>
            Excluir
          </Text>
        </Pressable>

      </View>

    </View>

  );

}

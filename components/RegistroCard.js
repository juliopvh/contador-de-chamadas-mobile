// COMPONENTE REGISTRO CARD
import {
  View,
  Text,
  Pressable
} from "react-native";

import { colors } from "../colors";

// IMPORTANDO O COMPONENTE REUTILIZÁVEL DE CARTÃO
import MeuCartao from "./MeuCartao";

export default function RegistroCard({
  registro,
  aoEditar,
  aoExcluir,
  tema = colors.light
}) {

  return (

    <MeuCartao tema={tema}>

      {/* NOME DO USUÁRIO */}

      <Text style={{ fontWeight: "bold", fontSize: 17, color: tema.text }}>
        {registro.nome}
      </Text>

      {/* RESULTADO */}

      <Text style={{ color: tema.subtitle, marginTop: 2 }}>
        Resultado: {registro.contador} / {registro.meta}
      </Text>

      {/* PROGRESSO */}

      <Text style={{ color: tema.subtitle }}>
        Progresso: {registro.progresso}%
      </Text>

      {/* DATA */}

      <Text
        style={{
          color: tema.subtitle,
          fontSize: 12,
          marginTop: 8,
        }}
      >
        Data: {new Date(registro.data).toLocaleString("pt-BR")}
      </Text>

      {/* BOTÕES */}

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

    </MeuCartao>

  );

}

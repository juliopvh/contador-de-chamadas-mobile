import { useCallback, useState } from "react";

import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";

import {
  useFocusEffect
} from "@react-navigation/native";

import {
  useSQLiteContext
} from "expo-sqlite";

import { colors } from "../colors";

import {
  listarHistorico,
  excluirRegistro,
  limparHistorico,
} from "../services/database";


export default function HistoricoScreen() {

  // CONECTANDO AO BANCO
  const db = useSQLiteContext();

  // ESTADOS
  const [historico, setHistorico] = useState([]);

  const [carregando, setCarregando] = useState(true);


  // ==================================
  // CARREGAR HISTÓRICO DO SQLITE
  // ==================================

  const carregarHistorico = async () => {

    try {

      setCarregando(true);

      const dados = await listarHistorico(db);

      setHistorico(dados);

    } catch (erro) {

      console.error(erro);

      Alert.alert(
        "Erro",
        "Não foi possível carregar o histórico."
      );

    } finally {

      setCarregando(false);

    }

  };


  // ATUALIZAR AO ABRIR A TELA
  useFocusEffect(
    useCallback(() => {

      carregarHistorico();

    }, [db])
  );


  // ==================================
  // FORMATAR DATA
  // ==================================

  const formatarData = (data) => {

    return new Date(data).toLocaleString("pt-BR");

  };


  // ==================================
  // EXCLUIR UM REGISTRO
  // ==================================

  const removerRegistro = (id) => {

    Alert.alert(
      "Excluir registro",
      "Deseja realmente excluir este registro?",

      [

        {
          text: "Cancelar",
          style: "cancel",
        },

        {
          text: "Excluir",
          style: "destructive",

          onPress: async () => {

            try {

              await excluirRegistro(db, id);

              await carregarHistorico();

            } catch (erro) {

              Alert.alert(
                "Erro",
                "Não foi possível excluir."
              );

            }

          },

        },

      ]

    );

  };


  // ==================================
  // LIMPAR TODO O HISTÓRICO
  // ==================================

  const apagarTudo = () => {

    Alert.alert(
      "Limpar histórico",
      "Deseja apagar todos os registros?",

      [

        {
          text: "Cancelar",
          style: "cancel",
        },

        {
          text: "Apagar tudo",
          style: "destructive",

          onPress: async () => {

            try {

              await limparHistorico(db);

              setHistorico([]);

            } catch (erro) {

              Alert.alert(
                "Erro",
                "Não foi possível limpar o histórico."
              );

            }

          },

        },

      ]

    );

  };


  // ==================================
  // APRESENTAR CADA REGISTRO
  // ==================================

  const renderItem = ({ item }) => (

    <View
      style={{
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
        elevation: 2,
      }}
    >

      <Text
        style={{
          fontSize: 17,
          fontWeight: "bold",
          color: "#0F172A",
          marginBottom: 8,
        }}
      >
        {item.nome}
      </Text>


      <Text style={{ color: "#64748B" }}>
        Resultado: {item.contador} / {item.meta}
      </Text>


      <Text style={{ color: "#64748B" }}>
        Progresso: {item.progresso}%
      </Text>


      <Text
        style={{
          color: "#64748B",
          fontSize: 12,
          marginTop: 8,
        }}
      >
        Data: {formatarData(item.data)}
      </Text>


      {/* BOTÃO EXCLUIR */}

      <Pressable
        style={{
          backgroundColor: colors.danger,
          padding: 10,
          borderRadius: 8,
          marginTop: 12,
          alignItems: "center",
        }}
        onPress={() => removerRegistro(item.id)}
      >

        <Text
          style={{
            color: "#FFFFFF",
            fontWeight: "bold",
          }}
        >
          Excluir registro
        </Text>

      </Pressable>

    </View>

  );


  // ==================================
  // INTERFACE DA TELA
  // ==================================

  return (

    <View
      style={{
        flex: 1,
        backgroundColor: colors.light.background,
        padding: 16,
      }}
    >

      <Text
        style={{
          fontSize: 23,
          fontWeight: "bold",
          color: colors.light.text,
          marginBottom: 15,
          textAlign: "center",
        }}
      >
        Meu Histórico
      </Text>


      {carregando ? (

        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

      ) : (

        <FlatList
          data={historico}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}

          ListEmptyComponent={

            <Text
              style={{
                textAlign: "center",
                color: colors.light.subtitle,
                marginTop: 40,
              }}
            >
              Nenhum registro encontrado.
              Salve seu primeiro resultado!
            </Text>

          }

        />

      )}


      {/* BOTÃO LIMPAR HISTÓRICO */}

      {!carregando && historico.length > 0 && (

        <Pressable
          style={{
            backgroundColor: colors.danger,
            padding: 15,
            borderRadius: 12,
            alignItems: "center",
            marginTop: 10,
          }}
          onPress={apagarTudo}
        >

          <Text
            style={{
              color: "#FFFFFF",
              fontWeight: "bold",
            }}
          >
            Limpar todo o histórico
          </Text>

        </Pressable>

      )}

    </View>

  );

}
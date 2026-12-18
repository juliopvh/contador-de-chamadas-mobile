import { useState, useEffect } from "react";

import {
  View,
  Text,
  Pressable,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

// IMPORTANDO AS FUNÇÕES DA API
import { buscarUsuarios, buscarPublicacoes } from "../services/api";

// IMPORTANDO O CONTEXTO DE TEMA
import { useAppContext } from "../contexts/AppContext";

export default function ApiScreen() {
  const { tema } = useAppContext();

  // ESTADOS DOS USUÁRIOS
  const [usuarios, setUsuarios] = useState([]);

  const [carregando, setCarregando] = useState(true);

  const [atualizando, setAtualizando] = useState(false);

  const [erro, setErro] = useState("");

  // ESTADOS DAS PUBLICAÇÕES
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  const [publicacoes, setPublicacoes] = useState([]);

  const [carregandoPublicacoes, setCarregandoPublicacoes] = useState(false);

  // =================================
  // CARREGAR USUÁRIOS
  // =================================

  const carregarUsuarios = async (atualizacao = false) => {
    try {
      if (atualizacao) {
        setAtualizando(true);
      } else {
        setCarregando(true);
      }

      setErro("");

      const dados = await buscarUsuarios();

      setUsuarios(dados);
    } catch (error) {
      console.error(error);

      setErro("Não foi possível carregar os usuários.");
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  };

  // =================================
  // CARREGAR AUTOMATICAMENTE
  // =================================

  useEffect(() => {
    carregarUsuarios();
  }, []);

  // =================================
  // SELECIONAR USUÁRIO
  // =================================

  const selecionarUsuario = async (usuario) => {
    setUsuarioSelecionado(usuario);

    setPublicacoes([]);

    setCarregandoPublicacoes(true);

    try {
      const dados = await buscarPublicacoes(usuario.id);

      setPublicacoes(dados);
    } catch (error) {
      console.error(error);

      setPublicacoes([]);
    } finally {
      setCarregandoPublicacoes(false);
    }
  };

  // =================================
  // CABEÇALHO DA LISTA
  // =================================

  const Cabecalho = () => (
    <View>
      <Text
        style={{
          fontSize: 23,
          fontWeight: "bold",
          color: tema.text,
          marginBottom: 15,
        }}
      >
        Consulta de Usuários
      </Text>

      {usuarioSelecionado && (
        <View
          style={{
            backgroundColor: tema.surfaceAlt,
            borderWidth: 1,
            borderColor: tema.border,
            padding: 15,
            borderRadius: 12,
            marginBottom: 15,
          }}
        >
          <Text
            style={{
              fontSize: 19,
              fontWeight: "bold",
              color: tema.text,
            }}
          >
            {usuarioSelecionado.name}
          </Text>

          <Text style={{ color: tema.text }}>{usuarioSelecionado.email}</Text>

          <Text style={{ color: tema.text }}>{usuarioSelecionado.phone}</Text>

          <Text style={{ color: tema.text }}>
            Cidade: {usuarioSelecionado.address.city}
          </Text>

          <Text
            style={{
              fontWeight: "bold",
              marginTop: 12,
              color: tema.text,
            }}
          >
            Publicações:
          </Text>

          {carregandoPublicacoes ? (
            <ActivityIndicator color={tema.primary} />
          ) : (
            publicacoes.map((item) => (
              <View
                key={item.id}
                style={{
                  backgroundColor: tema.surface,
                  borderWidth: 1,
                  borderColor: tema.border,
                  padding: 10,
                  borderRadius: 8,
                  marginTop: 8,
                }}
              >
                <Text style={{ fontWeight: "bold", color: tema.text }}>
                  {item.title}
                </Text>

                <Text style={{ color: tema.subtitle }}>{item.body}</Text>
              </View>
            ))
          )}
        </View>
      )}

      <Text
        style={{
          fontSize: 17,
          fontWeight: "bold",
          color: tema.text,
          marginBottom: 10,
        }}
      >
        Lista de usuários ({usuarios.length})
      </Text>
    </View>
  );

  // =================================
  // INTERFACE
  // =================================

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: tema.background,
        padding: 15,
      }}
    >
      {carregando && usuarios.length === 0 ? (
        <ActivityIndicator size="large" color={tema.primary} />
      ) : erro !== "" && usuarios.length === 0 ? (
        <Text style={{ color: tema.danger }}>{erro}</Text>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => String(item.id)}
          ListHeaderComponent={Cabecalho}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => carregarUsuarios(true)}
              tintColor={tema.subtitle}
              colors={[tema.primary]}
              progressBackgroundColor={tema.surface}
            />
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => selecionarUsuario(item)}
              style={{
                backgroundColor: tema.surface,
                borderWidth: 1,
                borderColor: tema.border,
                padding: 15,
                borderRadius: 12,
                marginBottom: 10,
              }}
            >
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "bold",
                  color: tema.text,
                }}
              >
                {item.name}
              </Text>

              <Text style={{ color: tema.subtitle }}>{item.email}</Text>

              <Text
                style={{
                  color: tema.link,
                  marginTop: 8,
                  fontWeight: "bold",
                }}
              >
                Ver detalhes e publicações →
              </Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

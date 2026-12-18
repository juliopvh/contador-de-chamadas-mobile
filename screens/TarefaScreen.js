import { useState, useEffect } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";

import {
  buscarTarefas,
  criarTarefa,
  atualizarTarefa,
  atualizarStatusTarefa,
  excluirTarefa,
} from "../services/api";

import { useAppContext } from "../contexts/AppContext";

export default function TarefasScreen() {
  const { tema } = useAppContext();

  const [tarefas, setTarefas] = useState([]);

  const [titulo, setTitulo] = useState("");

  const [editandoId, setEditandoId] = useState(null);

  const [tituloEdicao, setTituloEdicao] = useState("");

  const [carregando, setCarregando] = useState(true);

  const [salvando, setSalvando] = useState(false);

  const [atualizando, setAtualizando] = useState(false);

  const [erro, setErro] = useState("");

  // FILTRO SELECIONADO: "todas" | "concluidas" | "pendentes"
  const [filtro, setFiltro] = useState("todas");

  // =================================
  // INDICADORES DO DASHBOARD
  // =================================

  const totalTarefas = tarefas.length;

  const tarefasConcluidas = tarefas.filter((tarefa) => tarefa.completed);

  const tarefasPendentes = tarefas.filter((tarefa) => !tarefa.completed);

  const totalConcluidas = tarefasConcluidas.length;

  const totalPendentes = tarefasPendentes.length;

  // =================================
  // LISTA FILTRADA
  // =================================

  const tarefasFiltradas =
    filtro === "concluidas"
      ? tarefasConcluidas
      : filtro === "pendentes"
        ? tarefasPendentes
        : tarefas;

  // MENSAGEM DINÂMICA QUANDO NÃO HÁ REGISTROS PARA O FILTRO
  const mensagemVazia =
    filtro === "concluidas"
      ? "Nenhuma tarefa concluída."
      : filtro === "pendentes"
        ? "Nenhuma tarefa pendente."
        : "Nenhuma tarefa cadastrada.";

  // =================================
  // CONSULTAR TAREFAS
  // =================================

  async function carregarTarefas() {
    try {
      setErro("");

      const dados = await buscarTarefas();

      setTarefas(dados);
    } catch (error) {
      console.error(error);

      setErro("Não foi possível carregar as tarefas.");
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  useEffect(() => {
    carregarTarefas();
  }, []);

  // =================================
  // CADASTRAR TAREFA
  // =================================

  async function adicionarTarefa() {
    if (!titulo.trim()) {
      Alert.alert("Atenção", "Digite uma tarefa.");
      return;
    }

    try {
      setSalvando(true);

      const novaTarefa = await criarTarefa({
        title: titulo.trim(),
        completed: false,
        userId: 1,
      });

      // A API de demonstração não persiste
      // os registros no servidor.
      // Atualizamos a lista localmente.

      setTarefas((lista) => [
        ...lista.filter((item) => item.id !== novaTarefa.id),
        novaTarefa,
      ]);

      setTitulo("");

      Alert.alert("Sucesso", "Tarefa enviada para a API!");
    } catch (error) {
      console.error(error);

      Alert.alert("Erro", "Não foi possível cadastrar.");
    } finally {
      setSalvando(false);
    }
  }

  // =================================
  // EDITAR TAREFA (PUT)
  // =================================

  async function salvarEdicao(item) {
    if (!tituloEdicao.trim()) {
      Alert.alert("Atenção", "Digite um título.");
      return;
    }

    try {
      setSalvando(true);

      const tarefaAtualizada = await atualizarTarefa(item.id, {
        userId: item.userId,
        id: item.id,
        title: tituloEdicao.trim(),
        completed: item.completed,
      });

      setTarefas((lista) =>
        lista.map((tarefa) =>
          tarefa.id === item.id ? tarefaAtualizada : tarefa,
        ),
      );

      setEditandoId(null);
      setTituloEdicao("");

      Alert.alert("Sucesso", "Tarefa atualizada!");
    } catch (error) {
      console.error(error);

      Alert.alert("Erro", "Não foi possível atualizar.");
    } finally {
      setSalvando(false);
    }
  }

  // =================================
  // ALTERAR STATUS (PATCH)
  // =================================

  async function alternarStatus(item) {
    try {
      const novoStatus = !item.completed;

      await atualizarStatusTarefa(item.id, novoStatus);

      setTarefas((lista) =>
        lista.map((tarefa) =>
          tarefa.id === item.id ? { ...tarefa, completed: novoStatus } : tarefa,
        ),
      );
    } catch (error) {
      console.error(error);

      Alert.alert("Erro", "Não foi possível alterar o status.");
    }
  }

  // =================================
  // EXCLUIR TAREFA (DELETE)
  // =================================

  function confirmarExclusao(item) {
    Alert.alert("Excluir tarefa", "Deseja realmente excluir esta tarefa?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => removerTarefa(item),
      },
    ]);
  }

  async function removerTarefa(item) {
    try {
      await excluirTarefa(item.id);

      setTarefas((lista) => lista.filter((tarefa) => tarefa.id !== item.id));

      Alert.alert("Sucesso", "Tarefa excluída!");
    } catch (error) {
      console.error(error);

      Alert.alert("Erro", "Não foi possível excluir.");
    }
  }

  // =================================
  // INTERFACE DE CADA TAREFA
  // =================================

  function renderizarTarefa({ item }) {
    const editando = editandoId === item.id;

    return (
      <View
        style={{
          backgroundColor: tema.surface,
          borderWidth: 1,
          borderColor: tema.border,
          padding: 15,
          borderRadius: 12,
          marginBottom: 12,
        }}
      >
        {editando ? (
          <TextInput
            value={tituloEdicao}
            onChangeText={setTituloEdicao}
            placeholder="Novo título"
            placeholderTextColor={tema.placeholder}
            style={{
              borderWidth: 1,
              borderColor: tema.border,
              backgroundColor: tema.inputBackground,
              color: tema.text,
              borderRadius: 8,
              padding: 10,
              marginBottom: 10,
            }}
          />
        ) : (
          <Text
            style={{
              fontSize: 16,
              fontWeight: "bold",
              color: item.completed ? tema.success : tema.text,
              textDecorationLine: item.completed ? "line-through" : "none",
            }}
          >
            {item.title}
          </Text>
        )}

        <Text
          style={{
            color: tema.subtitle,
            marginTop: 5,
          }}
        >
          {item.completed ? "Concluída" : "Pendente"}
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            marginTop: 12,
            gap: 8,
          }}
        >
          <Pressable
            onPress={() => alternarStatus(item)}
            style={{
              backgroundColor: tema.primary,
              padding: 9,
              borderRadius: 7,
            }}
          >
            <Text style={{ color: tema.onAccent }}>
              {item.completed ? "Reabrir" : "Concluir"}
            </Text>
          </Pressable>

          {editando ? (
            <Pressable
              disabled={salvando}
              onPress={() => salvarEdicao(item)}
              style={{
                backgroundColor: tema.primary,
                padding: 9,
                borderRadius: 7,
              }}
            >
              <Text style={{ color: tema.onAccent }}>Salvar</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={() => {
                setEditandoId(item.id);
                setTituloEdicao(item.title);
              }}
              style={{
                backgroundColor: tema.surfaceAlt,
                borderWidth: 1,
                borderColor: tema.border,
                padding: 9,
                borderRadius: 7,
              }}
            >
              <Text style={{ color: tema.text }}>Editar</Text>
            </Pressable>
          )}

          <Pressable
            onPress={() => confirmarExclusao(item)}
            style={{
              backgroundColor: tema.danger,
              padding: 9,
              borderRadius: 7,
            }}
          >
            <Text style={{ color: tema.onAccent }}>Excluir</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // =================================
  // TELA PRINCIPAL
  // =================================

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: tema.background,
        padding: 15,
      }}
    >
      <Text
        style={{
          fontSize: 25,
          fontWeight: "bold",
          color: tema.text,
          marginBottom: 15,
        }}
      >
        Gerenciador de Tarefas
      </Text>

      {/* ==============================
          DASHBOARD DE PRODUTIVIDADE
      ============================== */}

      <View
        style={{
          flexDirection: "row",
          gap: 10,
          marginBottom: 15,
        }}
      >
        {/* TOTAL */}

        <View
          style={{
            flex: 1,
            backgroundColor: tema.surface,
            borderWidth: 1,
            borderColor: tema.border,
            borderRadius: 14,
            paddingVertical: 12,
            paddingHorizontal: 8,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 26,
              fontWeight: "800",
              color: tema.text,
            }}
          >
            {totalTarefas}
          </Text>

          <Text
            style={{
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 0.4,
              color: tema.subtitle,
              marginTop: 2,
              textAlign: "center",
            }}
          >
            Total
          </Text>
        </View>

        {/* CONCLUÍDAS */}

        <View
          style={{
            flex: 1,
            backgroundColor: tema.surface,
            borderWidth: 1,
            borderColor: tema.border,
            borderRadius: 14,
            paddingVertical: 12,
            paddingHorizontal: 8,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 26,
              fontWeight: "800",
              color: tema.success,
            }}
          >
            {totalConcluidas}
          </Text>

          <Text
            style={{
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 0.4,
              color: tema.subtitle,
              marginTop: 2,
              textAlign: "center",
            }}
          >
            Concluídas
          </Text>
        </View>

        {/* PENDENTES */}

        <View
          style={{
            flex: 1,
            backgroundColor: tema.surface,
            borderWidth: 1,
            borderColor: tema.border,
            borderRadius: 14,
            paddingVertical: 12,
            paddingHorizontal: 8,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 26,
              fontWeight: "800",
              color: tema.warning,
            }}
          >
            {totalPendentes}
          </Text>

          <Text
            style={{
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 0.4,
              color: tema.subtitle,
              marginTop: 2,
              textAlign: "center",
            }}
          >
            Pendentes
          </Text>
        </View>
      </View>

      <TextInput
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Digite uma nova tarefa..."
        placeholderTextColor={tema.placeholder}
        style={{
          backgroundColor: tema.inputBackground,
          borderWidth: 1,
          borderColor: tema.border,
          color: tema.text,
          borderRadius: 10,
          padding: 13,
          marginBottom: 10,
        }}
      />

      <Pressable
        disabled={salvando}
        onPress={adicionarTarefa}
        style={{
          backgroundColor: tema.primary,
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: tema.onAccent,
            fontWeight: "bold",
          }}
        >
          {salvando ? "Enviando..." : "Cadastrar tarefa"}
        </Text>
      </Pressable>

      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: tema.text,
          marginBottom: 10,
        }}
      >
        Minhas tarefas ({tarefasFiltradas.length})
      </Text>

      {/* ==============================
          BOTÕES DE FILTRAGEM
      ============================== */}

      <View
        style={{
          flexDirection: "row",
          gap: 8,
          marginBottom: 15,
        }}
      >
        {[
          { chave: "todas", rotulo: "TODAS" },
          { chave: "concluidas", rotulo: "CONCLUÍDAS" },
          { chave: "pendentes", rotulo: "PENDENTES" },
        ].map((opcao) => {
          const selecionado = filtro === opcao.chave;

          return (
            <Pressable
              key={opcao.chave}
              accessibilityRole="button"
              accessibilityState={{ selected: selecionado }}
              onPress={() => setFiltro(opcao.chave)}
              style={({ pressed }) => ({
                flex: 1,
                paddingVertical: 10,
                borderRadius: 10,
                borderWidth: 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: selecionado
                  ? tema.primary
                  : tema.surfaceAlt,
                borderColor: selecionado ? tema.primary : tema.border,
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "700",
                  color: selecionado ? tema.onAccent : tema.text,
                }}
              >
                {opcao.rotulo}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color={tema.primary} />
      ) : erro !== "" ? (
        <Text style={{ color: tema.danger }}>{erro}</Text>
      ) : (
        <FlatList
          data={tarefasFiltradas}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarTarefa}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => {
                setAtualizando(true);
                carregarTarefas();
              }}
              tintColor={tema.subtitle}
              colors={[tema.primary]}
              progressBackgroundColor={tema.surface}
            />
          }
          ListEmptyComponent={
            <Text
              style={{
                color: tema.subtitle,
                textAlign: "center",
                marginTop: 24,
              }}
            >
              {mensagemVazia}
            </Text>
          }
        />
      )}
    </View>
  );
}

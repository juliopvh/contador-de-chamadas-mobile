//HomeScreen.js
import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";

import {
  Text,
  View,
  Pressable,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";

// IMPORTANDO ESTILOS E CORES
import { styles } from "../styles";
import { colors } from "../colors";
import { useSQLiteContext } from "expo-sqlite";
import { salvarRegistro } from "../services/database";
import MeuBotao from "../components/MeuBotao";
import AsyncStorage from "@react-native-async-storage/async-storage";

// TEMAS DISPONÍVEIS NO APP
const TEMAS = ["light", "dark", "purpleTheme", "terminal"];

const NOMES_TEMAS = {
  light: "Claro",
  dark: "Escuro",
  purpleTheme: "Roxo",
  terminal: "Terminal",
};


export default function HomeScreen({ navigation }) {
  const db = useSQLiteContext();
  // ESTADOS
  const [nome, setNome] = useState("");
  const [contador, setContador] = useState(0);
  const [temaAtual, setTemaAtual] = useState("light");

  const [mensagemSalvamento, setMensagemSalvamento] = useState("");
  const [salvando, setSalvando] = useState(false);

  // TEMA ATUAL
  const tema = colors[temaAtual] || colors.light;

  // RESPONSIVIDADE
  const { width } = useWindowDimensions();
  const telaPequena = width < 400;

  // META E PROGRESSO
  const meta = 10;

  const progresso = Math.min((contador / meta) * 100, 100);

  // CARREGAR O TEMA SALVO AO ABRIR O APP
  useEffect(() => {
    const carregarTema = async () => {
      try {
        const salvo = await AsyncStorage.getItem("tema");

        if (salvo && TEMAS.includes(salvo)) {
          setTemaAtual(salvo);
        }
      } catch (erro) {
        console.error("Erro ao carregar o tema:", erro);
      }
    };

    carregarTema();
  }, []);

  // ALTERNAR TEMAS (claro → escuro → roxo → terminal)
  const proximoTema = TEMAS[(TEMAS.indexOf(temaAtual) + 1) % TEMAS.length];

  const trocarTema = () => {
    setTemaAtual(proximoTema);

    AsyncStorage.setItem("tema", proximoTema).catch((erro) =>
      console.error("Erro ao salvar o tema:", erro)
    );
  };

  // ABRIR TELA DE RESUMO
  const abrirResumo = () => {
    navigation.navigate("Resumo", {
      nome: nome.trim() || "Estudante",
      contador,
      meta,
      temaAtual,
    });
  };

  // =======================================
  // SALVAR RESULTADO NO HISTÓRICO
  // =======================================

  const salvarNoHistorico = async () => {
    setSalvando(true);

    setMensagemSalvamento("");

    try {
      // CRIANDO O REGISTRO
      const registro = {
        nome: nome.trim() || "Estudante",

        contador: contador,

        meta: meta,

        progresso: Math.round(progresso),

        data: new Date().toISOString(),
      };

      // SALVANDO DIRETAMENTE NO SQLITE
      const id = await salvarRegistro(db, registro);

      console.log("Registro salvo. ID:", id);

      setMensagemSalvamento("Resultado salvo no banco de dados!");
    } catch (erro) {
      console.error("Erro ao salvar no SQLite:", erro);

      setMensagemSalvamento("Erro ao salvar resultado.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: tema.background }]}>
      <StatusBar style={temaAtual === "light" ? "dark" : "light"} />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.cartao,
            {
              backgroundColor: tema.surface,
              padding: telaPequena ? 15 : 22,
            },
          ]}
        >
          {/* TÍTULO */}

          <Text
            style={[
              styles.titulo,
              {
                color: tema.text,
                fontSize: telaPequena ? 20 : 23,
              },
            ]}
          >
            Meu Contador de Metas
          </Text>

          {/* SUBTÍTULO */}

          <Text style={[styles.subtitulo, { color: tema.subtitle }]}>
            Programação Mobile I
          </Text>

          {/* CAMPO DE NOME */}

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: tema.inputBackground,
                borderColor: tema.border,
                color: tema.text,
              },
            ]}
            placeholder="Digite seu nome"
            placeholderTextColor={tema.subtitle}
            value={nome}
            onChangeText={setNome}
          />

          {/* SAUDAÇÃO */}

          <Text style={[styles.boasVindas, { color: tema.text }]}>
            {nome.trim() ? `Olá, ${nome.trim()}!` : "Olá, estudante!"}
          </Text>

          {/* PROGRESSO */}

          <View style={styles.linhaMeta}>
            <Text style={{ color: tema.text }}>Progresso da meta</Text>

            <Text style={{ color: tema.text }}>
              {contador} / {meta}
            </Text>
          </View>

          {/* BARRA DE PROGRESSO */}

          <View
            style={[styles.barraFundo, { backgroundColor: tema.progressTrack }]}
          >
            <View
              style={[
                styles.barraProgresso,
                { width: `${progresso}%`, backgroundColor: tema.accent },
              ]}
            />
          </View>

          <Text style={[styles.textoProgresso, { color: tema.subtitle }]}>
            {Math.round(progresso)}% concluído
          </Text>

          {/* MENSAGEM */}

          {contador >= meta ? (
            <Text style={[styles.mensagem, { color: colors.success }]}>
              Parabéns! Você concluiu a meta!
            </Text>
          ) : (
            <Text style={[styles.dica, { color: tema.subtitle }]}>
              Continue testando os botões.
            </Text>
          )}

          {/* DIMINUIR E ADICIONAR */}

          <View style={styles.linhaBotoes}>
            <Pressable
              disabled={contador === 0}
              style={[
                styles.botao,
                styles.botaoMenos,
                { backgroundColor: tema.neutro },
                contador === 0 && styles.botaoDesabilitado,
              ]}
              onPress={() => setContador((valor) => Math.max(0, valor - 1))}
            >
              <Text style={[styles.textoBotao, { color: tema.neutroTexto }]}>
                − Diminuir
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.botao,
                styles.botaoMais,
                { backgroundColor: tema.accent },
              ]}
              onPress={() => setContador((valor) => valor + 1)}
            >
              <Text style={[styles.textoBotao, { color: tema.accentText }]}>
                + Adicionar
              </Text>
            </Pressable>
          </View>

          {/* ZERAR E MUDAR TEMA */}

          <View style={styles.linhaBotoes}>
            <Pressable
              style={[
                styles.botao,
                styles.botaoZerar,
                { backgroundColor: tema.neutro },
              ]}
              onPress={() => setContador(0)}
            >
              <Text style={[styles.textoBotao, { color: tema.neutroTexto }]}>
                Zerar
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.botao,
                styles.botaoTema,
                { backgroundColor: tema.neutro },
              ]}
              onPress={trocarTema}
            >
              <Text style={[styles.textoBotao, { color: tema.neutroTexto }]}>
                Próximo Tema {NOMES_TEMAS[proximoTema]}
              </Text>
            </Pressable>
          </View>

          {/* BOTÃO DE NAVEGAÇÃO */}

          <Pressable
            style={[
              styles.botao,
              {
                backgroundColor: tema.accent,
                marginTop: 10,
              },
            ]}
            onPress={abrirResumo}
          >
            <Text style={[styles.textoBotao, { color: tema.accentText }]}>
              Ver resumo da meta
            </Text>
          </Pressable>

          {/* BOTÃO SALVAR RESULTADO */}

          <View style={{ marginTop: 10 }}>
            <MeuBotao
              titulo="Salvar resultado"
              cor={colors.success}
              onPress={salvarNoHistorico}
            />
          </View>

          {/* MENSAGEM DE CONFIRMAÇÃO */}

          {mensagemSalvamento !== "" && (
            <Text
              style={{
                textAlign: "center",
                marginTop: 10,
                color: tema.text,
              }}
            >
              {mensagemSalvamento}
            </Text>
          )}

          {/* BOTÃO ABRIR HISTÓRICO */}

          <Pressable
            style={[
              styles.botao,
              {
                flex: 0,
                width: "100%",
                backgroundColor: tema.neutro,
                marginTop: 10,
              },
            ]}
            onPress={() => navigation.navigate("Historico", { temaAtual })}
          >
            <Text style={[styles.textoBotao, { color: tema.neutroTexto }]}>
              Ver histórico
            </Text>
          </Pressable>
        </View>

        {/* RODAPÉ */}

        <Text style={[styles.rodape, { color: tema.subtitle }]}>
          Desenvolvido por Júlio César
        </Text>
      </ScrollView>
    </View>
  );
}

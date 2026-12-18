import { createContext, useContext, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { colors } from "../colors";

// CHAVE UTILIZADA PARA SALVAR O TEMA ESCOLHIDO
const CHAVE_TEMA = "@MeuPrimeiroApp:tema:v2";

// TEMAS DISPONÍVEIS
const TEMAS = ["light", "dark", "purpleTheme"];

// CRIANDO O CONTEXTO
const AppContext = createContext(null);

// PROVIDER DO APLICATIVO
export function AppProvider({ children }) {
  // ESTADO GLOBAL DO TEMA
  const [temaAtual, setTemaAtual] = useState("light");

  // INDICA SE O TEMA SALVO JÁ FOI CARREGADO
  const [temaCarregado, setTemaCarregado] = useState(false);

  // ESTADO GLOBAL DO NOME
  const [nomeUsuario, setNomeUsuario] = useState("");

  // CARREGAR O TEMA SALVO AO ABRIR O APP
  useEffect(() => {
    let ativo = true;

    async function carregarTema() {
      try {
        const temaSalvo = await AsyncStorage.getItem(CHAVE_TEMA);

        if (ativo && TEMAS.includes(temaSalvo)) {
          setTemaAtual(temaSalvo);
        }
      } catch (erro) {
        console.error("Erro ao carregar tema:", erro);
      } finally {
        if (ativo) {
          setTemaCarregado(true);
        }
      }
    }

    carregarTema();

    return () => {
      ativo = false;
    };
  }, []);

  // SALVAR O TEMA SEMPRE QUE ELE MUDAR
  useEffect(() => {
    if (!temaCarregado) {
      return;
    }

    AsyncStorage.setItem(CHAVE_TEMA, temaAtual).catch((erro) => {
      console.error("Erro ao salvar tema:", erro);
    });
  }, [temaAtual, temaCarregado]);

  // PALETA ATUAL
  const tema = colors[temaAtual] || colors.light;

  // FUNÇÃO PARA SELECIONAR UM TEMA DIRETAMENTE
  const selecionarTema = (novoTema) => {
    if (TEMAS.includes(novoTema)) {
      setTemaAtual(novoTema);
    }
  };

  // FUNÇÃO PARA TROCAR O TEMA (MODALIDADE CICLO)
  const trocarTema = () => {
    const indiceAtual = TEMAS.indexOf(temaAtual);

    const proximoIndice = (indiceAtual + 1) % TEMAS.length;

    setTemaAtual(TEMAS[proximoIndice]);
  };

  return (
    <AppContext.Provider
      value={{
        temaAtual,
        tema,
        trocarTema,
        selecionarTema,
        nomeUsuario,
        setNomeUsuario,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// FUNÇÃO PARA ACESSAR O CONTEXTO
export function useAppContext() {
  const contexto = useContext(AppContext);

  if (!contexto) {
    throw new Error("useAppContext precisa estar dentro de AppProvider");
  }

  return contexto;
}

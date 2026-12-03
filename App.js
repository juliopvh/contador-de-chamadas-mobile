import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// IMPORTANDO SQLITE
import * as SQLite from "expo-sqlite";
import { SQLiteProvider } from "expo-sqlite";

// IMPORTANDO INICIALIZAÇÃO DO BANCO
import { initializeDatabase } from "./services/database";

// IMPORTANDO AS TELAS
import HomeScreen from "./screens/HomeScreen";
import ResumoScreen from "./screens/ResumoScreen";
import HistoricoScreen from "./screens/HistoricoScreen";
import EditarRegistroScreen from "./screens/EditarRegistroScreen";

// CONFIGURAÇÃO DO SQLITE PARA WEB
// Executa antes de abrir o banco no navegador.
if (process.env.EXPO_OS === "web") {
  SQLite.configureWeb({});
}

// CRIANDO O NAVEGADOR
const Stack = createNativeStackNavigator();

export default function App() {

  return (

    <SQLiteProvider
      databaseName="metas.db"
      onInit={initializeDatabase}
      onError={(erro) => {
        console.error("ERRO AO INICIALIZAR SQLITE:", erro);
      }}
    >

      <NavigationContainer>

        <Stack.Navigator
          initialRouteName="Inicio"
          screenOptions={{
            headerStyle: {
              backgroundColor: "#2563EB",
            },

            headerTintColor: "#FFFFFF",

            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        >

          {/* TELA INICIAL */}

          <Stack.Screen
            name="Inicio"
            component={HomeScreen}
            options={{
              title: "Meu Contador de Metas",
            }}
          />

          {/* TELA DE RESUMO */}

          <Stack.Screen
            name="Resumo"
            component={ResumoScreen}
            options={{
              title: "Resumo da Meta",
            }}
          />

          {/* TELA DE HISTÓRICO */}

          <Stack.Screen
            name="Historico"
            component={HistoricoScreen}
            options={{
              title: "Histórico de Metas",
            }}
          />

          {/* TELA DE EDITAR */}

          <Stack.Screen
            name="EditarRegistro"
            component={EditarRegistroScreen}
            options={{
              title: "Editar Registro",
            }}
          />

        </Stack.Navigator>

      </NavigationContainer>

    </SQLiteProvider>

  );
}
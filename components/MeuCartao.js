// COMPONENTE MEU CARTÃO PARA AGRUPAR DE FORMA PADRONIZADA
import { View } from "react-native";

export default function MeuCartao({ children }) {

  return (

    <View
      style={{
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 20,
        marginBottom: 15,
        elevation: 3,
        shadowColor: "#0F172A",
        shadowOpacity: 0.1,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
      }}
    >

      {children}

    </View>

  );

}

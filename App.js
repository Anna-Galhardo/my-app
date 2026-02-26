import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView>
    <View style={styles.container}>
      <Text style = {styles.texto}>girassol</Text>
      <Image 
        source={{uri: "https://s2.glbimg.com/uYsIYy-rQgaW-2hI52R0mZ1cQMc=/620x455/e.glbimg.com/og/ed/f/original/2022/10/03/girassol-e-flor-entenda-casa-e-jardim.jpg"}} 
        style = {styles.image}
      />

      <Text style={styles.texto}>sorvete</Text>
      <Image 
        source={{uri: "https://marciatravessoni.com.br/wp-content/uploads/2021/09/Dia-do-Sorvete-promoc%CC%A7a%CC%83o-em-Fortaleza-819x1024.jpeg"}} 
        style = {styles.image}
      />

      <Text style={styles.texto}>bolo</Text>
      <Image 
        source={{uri: "https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/beirario/media/uploads/produtos/foto/kidtfesb/file.jpg"}} 
        style = {styles.image}
      />

      <Text style={styles.texto}>coca-cola</Text>
      <Image 
        source={{uri: "https://thumbs.dreamstime.com/b/copo-de-refrigerante-coca-cola-refrescante-frio-com-lata-gelo-cl%C3%A1ssica-isolado-em-branco-met%C3%A1lico-isolada-201408962.jpg"}} 
        style = {styles.image}
      />

      <Text style={styles.texto}>calopsita</Text>
      <Image 
        source={{uri: "https://cobasiblog.blob.core.windows.net/production-ofc/2021/06/4.png"}} 
        style = {styles.image}
      />

      <Text style={styles.texto}>urso polar</Text>
      <Image 
        source={{uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS17JXzL3qKOfizq9jCPEAu4Jqh_DlfeKtJsQ&s"}} 
        style = {styles.image}
      />



     <Text style={styles.texto}>Tartaruga</Text>
     <Image 
        source={require("./assets/image.png")} 
        style = {styles.image}
      />

      <Text style={styles.texto}>pato</Text>
     <Image 
        source={require("./assets/pato.jpg")} 
        style = {styles.image}
      />

      <Text style={styles.texto}>irmão do jorel</Text>
     <Image 
        source={require("./assets/irmao.jpg")} 
        style = {styles.image}
      />

      <Text style={styles.texto}>edna modas</Text>
     <Image 
        source={require("./assets/Edna.jpg")} 
        style = {styles.image}
      />


      


























      <StatusBar style="auto" />
    </View>
   </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto:{
    fontSize: 30,
  },
  image:{
    width: "100%",
    height: 300
  },
});

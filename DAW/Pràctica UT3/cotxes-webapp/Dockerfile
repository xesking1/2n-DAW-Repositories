# Imatge oficial de Tomcat 11 amb Java 21 (JRE) sobre Ubuntu Noble
FROM tomcat:11.0-jre21-temurin-noble

# Copiam el .war generat amb "mvn clean package".
# El nom del fitxer decideix la ruta: /cotxes-webapp
COPY target/cotxes-webapp.war /usr/local/tomcat/webapps/cotxes-webapp.war

# Port intern del contenidor (Tomcat escolta pel 8080)
EXPOSE 8080

# Arrancam Tomcat en primer pla (si s'atura, s'atura el contenidor)
CMD ["catalina.sh", "run"]
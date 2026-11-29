package com.example.cotxes.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * Classe centralitzada per obtenir connexions a la base de dades MariaDB.
 * Totes les dades de connexió es llegeixen de variables d'entorn,
 * de manera que no hi ha cap contrasenya escrita dins del codi.
 */
public class DBUtil {

    // Variables d'entorn obligatòries (sense valor per defecte)
    private static final String HOST = System.getenv("DB_HOST");
    private static final String USER = System.getenv("DB_USER");
    private static final String PASS = System.getenv("DB_PASSWORD");

    // Variables d'entorn opcionals (amb valor per defecte)
    private static final String PORT = valorOPerDefecte(System.getenv("DB_PORT"), "3306");
    private static final String NAME = valorOPerDefecte(System.getenv("DB_NAME"), "cotxes");

    // URL JDBC de MariaDB: jdbc:mariadb://HOST:PORT/NAME
    private static final String URL = "jdbc:mariadb://" + HOST + ":" + PORT + "/" + NAME;

    static {
        try {
            // Carreguem el driver JDBC de MariaDB
            Class.forName("org.mariadb.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new RuntimeException("No es troba el driver de MariaDB", e);
        }
        // Escrivim al log la URL i l'usuari. MAI la contrasenya.
        System.out.println("[DBUtil] URL de connexió: " + URL);
        System.out.println("[DBUtil] Usuari: " + USER);
    }

    /**
     * Retorna una connexió nova a la base de dades.
     * Llança SQLException si falta alguna variable d'entorn obligatòria.
     */
    public static Connection getConnection() throws SQLException {
        if (esBuit(HOST) || esBuit(USER) || esBuit(PASS)) {
            throw new SQLException("Falten variables d'entorn de connexió a la base de dades. "
                    + "Cal definir DB_HOST, DB_USER i DB_PASSWORD.");
        }
        return DriverManager.getConnection(URL, USER, PASS);
    }

    // Retorna el valor si no és buit; si ho és, retorna el valor per defecte
    private static String valorOPerDefecte(String valor, String perDefecte) {
        return esBuit(valor) ? perDefecte : valor;
    }

    // Indica si un text és nul o només conté espais
    private static boolean esBuit(String valor) {
        return valor == null || valor.isBlank();
    }
}

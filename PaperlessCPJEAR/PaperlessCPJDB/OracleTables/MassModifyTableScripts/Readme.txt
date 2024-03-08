Generating Drop Table commands:
-------------------------------
-Run GenerateDropAllTablesScripts.sql in a SQL Developer worksheet
-Returns a column of drop table statements for every table in the database
-Entire column can be directly copy-pasted to a worksheet


Generating Create Table commands:
-------------------------------
-Open GenerateAddAllTablesScripts.bat in a text editor
-Change the value of the "scriptsDir" variable to your local directory containing the Create Table scripts. Do NOT include a trailing "\"
-By default the output file will be created in the working directory. If you want to change this, change the value of the "outputDir" variable to the desired output directory. Do NOT include a trailing "\"
-Save and run the bat script. It will generate a file called AddTableStatements.sql in the specified output directory
-Open the file in SQL Developer or copy/paste the contents to a worksheet and run


Note: Neither of these scripts make any guarantees about the legality of the statements order. They may not run successfully in the order they're generated due to table interdependencies.
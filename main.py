import pandas as pd
excel = pd.read_excel("Database.py/Dados dataset.xlsx")

Data = input("Qual data você quer analisar?")

analise = excel.sort_values(Data)

print(analise)

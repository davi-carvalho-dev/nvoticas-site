from typing import Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

class ContatoCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    nome : str = Field(min_length=2 , max_length=100)
    telefone : str = Field(min_length=10 , max_length=20)
    email : EmailStr | None = Field(None)
    assunto : Literal["orcamento", "armacoes", "lentes", "outro"]
    mensagem : str = Field(min_length=1, max_length=2000)
    consentimento : bool

    @field_validator("email", mode="before")
    @classmethod
    def email_vazio(cls,value) :
        if value == "":
            return None
        else:
            return value

    @field_validator("consentimento")
    @classmethod
    def exigir_consentimento(cls, value):
        if value is False:
            raise ValueError("Consentimento é obrigatório")
        return value
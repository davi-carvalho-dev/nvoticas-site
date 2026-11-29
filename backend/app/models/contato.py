from datetime import datetime
from sqlalchemy import String, Text, DateTime, Identity, func
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base


class Contato(Base) :
    __tablename__ = "contatos"
    id: Mapped[int] = mapped_column(Identity(always=True), primary_key=True)
    nome: Mapped[str] = mapped_column(String(100))
    telefone: Mapped[str] = mapped_column(String(20))
    email: Mapped[str | None] = mapped_column(String(254))
    assunto: Mapped[str] = mapped_column(String(50))
    mensagem: Mapped[str] = mapped_column(Text)
    consentimento : Mapped[bool] = mapped_column()
    criado_em: Mapped[datetime] = mapped_column(DateTime(timezone=True) , server_default=func.now())


                                                
    
using System;
using System.Collections.Generic;
using Agenda_api.Models;
using Microsoft.EntityFrameworkCore;

namespace Agenda_api.Data;

public partial class PostgresContext : DbContext
{
    public PostgresContext()
    {
    }

    public PostgresContext(DbContextOptions<PostgresContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Agendamento> Agendamentos { get; set; }

    public virtual DbSet<Barbeiro> Barbeiros { get; set; }

    public virtual DbSet<Cliente> Clientes { get; set; }

    public virtual DbSet<Servico> Servicos { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseNpgsql("Host=db.wuqbfwrbducuexhubxru.supabase.co;Database=postgres;Username=postgres;Password=@g3nd@W3b*@!;SSL Mode=Require;Trust Server Certificate=true");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder
            .HasPostgresEnum("auth", "aal_level", new[] { "aal1", "aal2", "aal3" })
            .HasPostgresEnum("auth", "code_challenge_method", new[] { "s256", "plain" })
            .HasPostgresEnum("auth", "factor_status", new[] { "unverified", "verified" })
            .HasPostgresEnum("auth", "factor_type", new[] { "totp", "webauthn", "phone" })
            .HasPostgresEnum("auth", "oauth_authorization_status", new[] { "pending", "approved", "denied", "expired" })
            .HasPostgresEnum("auth", "oauth_client_type", new[] { "public", "confidential" })
            .HasPostgresEnum("auth", "oauth_registration_type", new[] { "dynamic", "manual" })
            .HasPostgresEnum("auth", "oauth_response_type", new[] { "code" })
            .HasPostgresEnum("auth", "one_time_token_type", new[] { "confirmation_token", "reauthentication_token", "recovery_token", "email_change_token_new", "email_change_token_current", "phone_change_token" })
            .HasPostgresEnum("realtime", "action", new[] { "INSERT", "UPDATE", "DELETE", "TRUNCATE", "ERROR" })
            .HasPostgresEnum("realtime", "equality_op", new[] { "eq", "neq", "lt", "lte", "gt", "gte", "in" })
            .HasPostgresEnum("storage", "buckettype", new[] { "STANDARD", "ANALYTICS", "VECTOR" })
            .HasPostgresExtension("extensions", "pg_stat_statements")
            .HasPostgresExtension("extensions", "pgcrypto")
            .HasPostgresExtension("extensions", "uuid-ossp")
            .HasPostgresExtension("graphql", "pg_graphql")
            .HasPostgresExtension("vault", "supabase_vault");

        modelBuilder.Entity<Agendamento>(entity =>
        {
            entity.HasKey(e => e.IdAgendamento).HasName("Agendamento_pkey");

            entity.ToTable("Agendamento", tb => tb.HasComment("agendamentos"));

            entity.Property(e => e.IdAgendamento).ValueGeneratedOnAdd();
            entity.Property(e => e.CriadoEm).HasDefaultValueSql("now()");
            entity.Property(e => e.Descricao).HasColumnType("character varying");

            entity.HasOne(d => d.IdAgendamentoNavigation).WithOne(p => p.Agendamento)
                .HasForeignKey<Agendamento>(d => d.IdAgendamento)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Agendamento_IdAgendamento_fkey");

            entity.HasOne(d => d.IdAgendamento1).WithOne(p => p.Agendamento)
                .HasForeignKey<Agendamento>(d => d.IdAgendamento)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Agendamento_IdAgendamento_fkey1");

            entity.HasOne(d => d.IdAgendamento2).WithOne(p => p.Agendamento)
                .HasForeignKey<Agendamento>(d => d.IdAgendamento)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Agendamento_IdAgendamento_fkey2");
        });

        modelBuilder.Entity<Barbeiro>(entity =>
        {
            entity.HasKey(e => e.IdBarbeiro).HasName("Barbeiro_pkey");

            entity.ToTable("Barbeiro", tb => tb.HasComment("barbeiros"));

            entity.Property(e => e.CriadoEm).HasDefaultValueSql("now()");
            entity.Property(e => e.Nome).HasColumnType("character varying");
        });

        modelBuilder.Entity<Cliente>(entity =>
        {
            entity.HasKey(e => e.IdCliente).HasName("Cliente_pkey");

            entity.ToTable("Cliente", tb => tb.HasComment("clientes"));

            entity.Property(e => e.CriadoEm).HasDefaultValueSql("now()");
            entity.Property(e => e.Nome).HasColumnType("character varying");
        });

        modelBuilder.Entity<Servico>(entity =>
        {
            entity.HasKey(e => e.IdServico).HasName("Servico_pkey");

            entity.ToTable("Servico", tb => tb.HasComment("serviços"));

            entity.Property(e => e.Nome).HasColumnType("character varying");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
